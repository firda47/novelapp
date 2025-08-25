"use client";
import React, { FunctionComponent, useEffect, useRef, useState } from "react";
import EditorJS, { ToolConstructable, ToolSettings } from "@editorjs/editorjs";
import { tools } from "./tools";
// @ts-ignore
import Undo from "editorjs-undo";
import { useActionContext } from "@/src/context/ActionContext";

/**
 *
 * @param {EditorJS.Tool[]} toolsList
 * @param {*} param1
 * @param {EditorJS.EditorConfig} options
 */

export const useEditor = (
  toolsList: { [toolName: string]: ToolConstructable | ToolSettings<any> },
  { data, editorRef }: any,
  options: EditorJS.EditorConfig = {}
) => {
  const { setUndoAction, setRedoAction } = useActionContext();

  const undoRef = useRef<Undo | null>(null);
  const [editorInstance, setEditor] = useState<EditorJS | null>(null);
  const {
    data: ignoreData,
    tools: ignoreTools,
    holder: ignoreHolder,
    ...editorOptions
  } = options;

  // initialize
  useEffect(() => {
    // create instance
    const editor = new EditorJS({
      /**
       * Id of Element that should contain the Editor
       */
      holder: "editor-js",

      /**
       * Available Tools list.
       * Pass Tool's class or Settings object for each Tool you want to use
       */
      tools: toolsList,

      /**
       * Previously saved data that should be rendered
       */
      data: data || {},

      initialBlock: "paragraph",

      // Override editor options
      ...editorOptions,
      onReady: () => {
        undoRef.current = new Undo({ editor });
        undoRef.current.initialize(data || {});
        if (undoRef.current) {
          setUndoAction(() => undoRef.current?.undo());

          setRedoAction(() => undoRef.current?.redo());
        }
      },
    });

    setEditor(editor);

    // cleanup
    return () => {
      editor.isReady
        .then(() => {
          undoRef.current = null;
          editor.destroy();
          setEditor(null);
        })
        .catch((e) => console.error("ERROR editor cleanup", e));
    };
  }, [toolsList, setUndoAction, setRedoAction]);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const isUndo = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z";
      if (isUndo && !undoRef.current) {
        e.preventDefault(); // Cegah error karena Undo belum siap
      }
    };

    window.addEventListener("keydown", handler);
    return () => {
      window.removeEventListener("keydown", handler);
    };
  }, []);

  // set reference
  useEffect(() => {
    if (!editorInstance) {
      return;
    }
    // Send instance to the parent
    if (editorRef) {
      editorRef(editorInstance);
    }
  }, [editorInstance, editorRef, setUndoAction, setRedoAction]);

  return { editor: editorInstance };
};
export const useEditorReadOnly = (
  toolsList: { [toolName: string]: ToolConstructable | ToolSettings<any> },
  { data }: any,
  options: EditorJS.EditorConfig = {}
) => {
  const [editorInstance, setEditor] = useState<EditorJS | null>(null);
  const {
    data: ignoreData,
    tools: ignoreTools,
    holder: ignoreHolder,
    ...editorOptions
  } = options;

  useEffect(() => {
    const editor = new EditorJS({
      holder: "editor-js",
      tools: toolsList,
      data: data || {},
      initialBlock: "paragraph",
      readOnly: true, // 👈 penting di sini
      ...editorOptions,
      onReady: () => {},
    });

    setEditor(editor);

    return () => {
      editor.isReady
        .then(() => {
          editor.destroy();
          setEditor(null);
        })
        .catch((e) => console.error("ERROR editor cleanup", e));
    };
  }, [toolsList]);
  return { editor: editorInstance };
};

export const EditorContainer = ({
  editorRef,
  children,
  data,
  options,
}: any) => {
  useEditor(tools as any, { data, editorRef }, options);

  return (
    <React.Fragment>
      <div className="prose max-w-none md:p-2 sm:p-1" id="editor-js" />
      {children}
    </React.Fragment>
  );
};

export const EditorContainerReadOnly = ({
  data,
  options,
  children,
}: {
  data: any;
  options?: EditorJS.EditorConfig;
  children?: React.ReactNode;
}) => {
  useEditorReadOnly(tools as any, { data }, options);

  return (
    <>
      <div className="prose max-w-none md:p-2 sm:p-1" id="editor-js" />
      {children}
    </>
  );
};

export default EditorContainer;
