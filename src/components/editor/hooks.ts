"use client";
import Constant from "@/src/constants";
import { IEditorJS } from "@/src/types/editor-js";
import { useCallback, useState, useEffect } from "react";

export const dataKey = "editorData";

export const useSaveCallback = (editor: any): any => {
  return useCallback(async () => {
    if (!editor) return;
    try {
      return await editor.save();
    } catch (e) {
      console.error("SAVE RESULT failed", e);
    }
  }, [editor]);
};

// Set editor data after initializing
export const useSetData = (editor: any, data: any) => {
  useEffect(() => {
    if (!editor || !data) {
      return;
    }

    editor.isReady.then(() => {
      // fixing an annoying warning in Chrome `addRange(): The given range isn't in document.`
      setTimeout(() => {
        editor.render(data);
      }, 100);
    });
  }, [editor, data]);
};
export const useClearDataCallback = (editor: any) => {
  return useCallback(async () => {
    if (!editor) return;

    await editor.isReady;

    // fixing an annoying warning in Chrome `addRange(): The given range isn't in document.`
    setTimeout(() => {
      editor.clear();
    }, 100);
  }, [editor]);
};

// load saved data
export const useLoadData = () => {
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  // Mimic async data load
  useEffect(() => {
    setLoading(true);
    const id = setTimeout(() => {
      console.group("EDITOR load data");
      const saved = localStorage.getItem(dataKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        setData(parsed);
        console.dir(parsed);
      } else {
        console.info("No saved data, using initial");
        setData(Constant.INITIAL_EDITOR_JS);
      }
      console.groupEnd();
      setLoading(false);
    }, 200);

    return () => {
      setLoading(false);
      clearTimeout(id);
    };
  }, []);

  return { data, loading };
};
