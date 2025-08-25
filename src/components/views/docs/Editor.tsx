"use client";
import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { options, useClearDataCallback } from "@/src/components/editor";
import { useDocumentationContext } from "@/src/context/DocumentationContext";
import EmptyComponent from "../projects/EmptyComponent";
import { useActionContext } from "@/src/context/ActionContext";
import { DocumentationResponse } from "@/src/lib/dtos/doc-dto";
import Constant from "@/src/constants";

const Editor = dynamic<{
  editorRef: any;
  children?: any;
  data: any;
  options: any;
}>(
  () =>
    import("@/src/components/editor/editor").then((mod) => mod.EditorContainer),
  {
    ssr: false,
  }
);
const findDocBySlugPath = (
  docs: DocumentationResponse[],
  slugPath: string[]
): DocumentationResponse | undefined => {
  if (slugPath.length === 0) return undefined;

  const currentSlug = slugPath[0];
  const remainingPath = slugPath.slice(1);

  for (const doc of docs) {
    if (doc.slug === currentSlug) {
      if (remainingPath.length === 0) {
        return doc;
      }
      if (doc.children) {
        return findDocBySlugPath(doc.children, remainingPath);
      }
    }
  }

  return undefined;
};

export default function EditorPage({ slug }: { slug?: string[] }) {
  const {
    documents,
    session,
    updateDoc,
    setDocuments,
    setActiveDoc,
    activeDoc,
  } = useDocumentationContext();
  const { setTriggerAction, setClearAction } = useActionContext();

  const [initialData, setInitialData] =
    useState<DocumentationResponse | null>();
  const [editor, setEditor] = useState<null | any>(null);

  const clearData = useClearDataCallback(editor);

  useEffect(() => {
    if (!slug || documents.length === 0) return;

    const doc = findDocBySlugPath(documents, slug);
    // console.log("NILAII DOC FROM USE EFFECTT", doc);

    if (doc) {
      try {
        setInitialData({
          ...doc,
          content: doc.content
            ? JSON.parse(doc.content)
            : Constant.INITIAL_EDITOR_JS,
        });
        setActiveDoc(doc);
      } catch {
        setInitialData({ ...doc, content: Constant.INITIAL_EDITOR_JS });
        setActiveDoc(doc);
      }
    } else {
      console.warn("Document not found for slug:", slug);
    }
  }, [slug, documents]);

  useEffect(() => {
    setTriggerAction(async () => {
      // console.log("Trigger Action Called");
      if (!editor || !initialData) return;
      // console.log("Trigger Action After intial Data Called");

      try {
        const onSave = await editor.save();
        setDocuments((documents: DocumentationResponse[]) => {
          return documents.map((doc: DocumentationResponse) => {
            if (doc.id === initialData.documentation_id) {
              return {
                ...doc,
                content: JSON.stringify(onSave),
              };
            }
            return doc;
          });
        });
        setActiveDoc((prev: DocumentationResponse) =>
          prev?.documentation_id === initialData.documentation_id
            ? { ...prev, content: JSON.stringify(onSave) }
            : prev
        );
        await updateDoc(
          initialData.documentation_id,
          {
            ...initialData,
            content: JSON.stringify(onSave),
          },
          session.accessToken!
        );
      } catch (e) {
        console.error("SAVE ERROR", e);
      }
    });

    return () => {
      setTriggerAction(async () => {});
    };
  }, [editor, initialData, setDocuments, setTriggerAction]);
  useEffect(() => {
    setClearAction(async () => {
      if (!editor || !initialData) return;

      try {
        // Clear editor content
        clearData();
        // Reset dokumen dalam state
        setDocuments((documents: DocumentationResponse[]) => {
          return documents.map((doc: DocumentationResponse) => {
            if (doc.documentation_id === initialData.documentation_id) {
              return {
                ...doc,
                content: JSON.stringify({ blocks: [] }),
              };
            }
            return doc;
          });
        });
      } catch (e) {
        console.error("CLEAR ERROR", e);
      }
    });

    return () => {
      setClearAction(() => {});
    };
  }, [editor, initialData, clearData, setClearAction, setDocuments]);

  if (!initialData)
    return (
      <EmptyComponent
        title="Cannot Found Docs you are looking for"
        subTitle="Please Start with selected documentation inside sidebar"
      />
    );
  // console.log("ININ NILAI DARI INITIAL DATA", initialData);
  return (
    <Editor
      editorRef={setEditor}
      options={options}
      data={initialData.content}
    />
  );
}
