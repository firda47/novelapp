// components/Editor.tsx (atau file Anda)
"use client";

import { memo, useCallback, useEffect, useRef } from "react";
import EditorJs from "@editorjs/editorjs";
import Paragraph from "@editorjs/paragraph";
// Jika Anda masih ingin heading tapi read-only, import Header

// @ts-ignore
import Marker from "@editorjs/marker";

import { toast } from "sonner";

// @ts-ignore
import Undo from "editorjs-undo";

// import Header from '@editorjs/header';
import { useActionContext } from "@/src/context/ActionContext";
import SingleHeader from "@/src/types/ReadonlyHeader";

interface EditorProps {
  fileData: any;
  onSave: (data: any) => Promise<void>;
  chapterId: string;
  updateEditorData?: (data: any) => void; // Callback baru
}

const EditorWorkspace = memo(
  ({ fileData, onSave, chapterId, updateEditorData }: EditorProps) => {
    const { setUndoAction, setRedoAction } = useActionContext();
    const ref = useRef<EditorJs | null>(null);
    const undoRef = useRef<Undo | null>(null);
    const lastSavedData = useRef<string | null>(null);
    const latestData = useRef<any>(null);
    const isDataChanged = useRef<boolean>(false);
    const isMounted = useRef<boolean>(false);
    // const { debounce } = useDebounce();
    const initEditor = useCallback(() => {
      if (ref.current || isMounted.current) return;

      const initialData = getInitialData(fileData, chapterId);
      const editor: EditorJs = new EditorJs({
        holder: "editorjs",
        placeholder: "Write your absolute masterpiece!",
        tools: {
          header: {
            // @ts-ignore
            class: SingleHeader,
            inlineToolbar: false,
            config: { placeholder: "Chapter Title" },
          },
          paragraph: {
            // @ts-ignore
            class: Paragraph,
            inlineToolbar: ["bold", "italic", "Marker"],
          },
          Marker: {
            class: Marker,
            shortcut: "CMD+SHIFT+M",
          },
        },
        data: initialData,

        onChange: async () => {
          const outputData = await ref.current?.save();
          if (outputData) {
            const serialized = JSON.stringify(outputData);
            if (serialized !== lastSavedData.current) {
              latestData.current = outputData;
              isDataChanged.current = true;
              if (updateEditorData) {
                updateEditorData(outputData);
                saveData(outputData);
              }
            }
          }
        },
        // }, 3000)(),
        onReady: () => {
          ref.current = editor;
          isMounted.current = true;
          undoRef.current = new Undo({ editor });
          undoRef.current.initialize(initialData);
          setUndoAction(() => undoRef.current?.undo());
          setRedoAction(() => undoRef.current?.redo());
        },
      });
    }, [updateEditorData, setUndoAction, setRedoAction]);

    const saveData = useCallback(
      async (data: any) => {
        if (!data) return;
        const serialized = JSON.stringify(data);
        if (serialized === lastSavedData.current) return;

        try {
          await onSave(data);
          lastSavedData.current = serialized;
          isDataChanged.current = false;
          if (undoRef.current) {
            undoRef.current.initialize(data);
          }
        } catch (e) {
          toast.error(`Somthing went worng, while saving a chapter ${e}`);
          console.error("Kesalahan saat menyimpan:", e);
        }
      },
      [onSave]
    );

    useEffect(() => {
      if (!ref.current || !fileData) return;

      const newData = getInitialData(fileData, chapterId);
      const serializedNewData = JSON.stringify(newData);

      if (serializedNewData !== lastSavedData.current) {
        ref.current.render(newData);
        lastSavedData.current = serializedNewData;
        isDataChanged.current = false;
        if (undoRef.current) {
          undoRef.current.initialize(newData);
        }
      }
    }, [fileData, chapterId]);

    useEffect(() => {
      initEditor();

      return () => {
        if (ref.current && isMounted.current) {
          ref.current.destroy();
          ref.current = null;
          undoRef.current = null;
          isMounted.current = false;
          setUndoAction(() => () => {});
          setRedoAction(() => () => {});
        }
      };
    }, [initEditor, setUndoAction, setRedoAction]);

    return <div id="editorjs" className="prose max-w-none" />;
  }
);

function getInitialData(fileData: any, chapterId: string) {
  try {
    const parsed = fileData ? JSON.parse(fileData) : getDefaultData(chapterId);

    if (Array.isArray(parsed.blocks)) {
      const headerBlocks = parsed.blocks.filter(
        (block: any) => block.type === "header"
      );
      const otherBlocks = parsed.blocks.filter(
        (block: any) => block.type !== "header"
      );

      parsed.blocks = [...headerBlocks, ...otherBlocks];
    }

    return parsed;
  } catch {
    return getDefaultData(chapterId);
  }
}

function getDefaultData(chapterId: string) {
  return {
    time: new Date().getTime(),
    blocks: [
      {
        type: "header",
        data: { text: `Chapter ${chapterId}`, level: 1 },
      },
      {
        type: "paragraph",
        data: { text: "" },
      },
    ],
    version: "2.28.0",
  };
}

export default EditorWorkspace;
