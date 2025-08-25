// lib/context/ActionContext.tsx
"use client";

import { createContext, useContext, useCallback, useState } from "react";

type ActionContextType = {
  triggerAction: () => Promise<void>;
  setTriggerAction: (action: () => Promise<void>) => void;
  undoAction: () => void;
  setUndoAction: (action: () => void) => void;
  redoAction: () => void;
  setRedoAction: (action: () => void) => void;
  clearAction: () => void;
  setClearAction: (action: () => void) => void;
};

const ActionContext = createContext<ActionContextType | undefined>(undefined);

export function ActionProvider({ children }: { children: React.ReactNode }) {
  const [action, setAction] = useState<() => Promise<void>>(async () => {});
  const [undoAction, setUndoActionState] = useState<() => void>(() => {});
  const [redoAction, setRedoActionState] = useState<() => void>(() => {});
  const [clearAction, setClearActionState] = useState<() => void>(() => {});
  const triggerAction = useCallback(async () => {
    await action();
  }, [action]);

  const setTriggerAction = useCallback((newAction: () => Promise<void>) => {
    setAction(() => newAction);
  }, []);

  const setUndoAction = useCallback((newAction: () => void) => {
    setUndoActionState(() => newAction);
  }, []);

  const setRedoAction = useCallback((newAction: () => void) => {
    setRedoActionState(() => newAction);
  }, []);
  const setClearAction = useCallback((newAction: () => void) => {
    setClearActionState(() => newAction);
  }, []);

  return (
    <ActionContext.Provider
      value={{
        triggerAction,
        setTriggerAction,
        undoAction,
        setUndoAction,
        redoAction,
        setClearAction,
        clearAction,
        setRedoAction,
      }}
    >
      {children}
    </ActionContext.Provider>
  );
}

export function useActionContext() {
  const context = useContext(ActionContext);
  if (!context) {
    throw new Error("useActionContext must be used within an ActionProvider");
  }
  return context;
}
