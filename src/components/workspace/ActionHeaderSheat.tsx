import { useEffect, useState } from "react";
import clsx from "clsx";
import { UndoIcon, RedoIcon } from "lucide-react";

export default function EditorToolbar({ undoInstance }: { undoInstance: any }) {
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  useEffect(() => {
    if (!undoInstance) return;

    const updateState = () => {
      setCanUndo(undoInstance.canUndo);
      setCanRedo(undoInstance.canRedo);
    };

    // Update awal dan setiap aksi
    updateState();
    undoInstance.subscribe(updateState); // asumsi Undo punya subscribe()

    return () => {
      undoInstance.unsubscribe?.(updateState);
    };
  }, [undoInstance]);

  const handleUndo = () => {
    if (canUndo) {
      undoInstance.undo();
    }
  };

  const handleRedo = () => {
    if (canRedo) {
      undoInstance.redo();
    }
  };

  return (
    <div className="sticky top-0 z-50 bg-gray-100 border-b px-4 py-2">
      <div className="flex justify-end items-center space-x-2">
        <button
          onClick={handleUndo}
          title="Undo (Ctrl+Z / Cmd+Z)"
          className={clsx(
            "relative group p-2 rounded hover:bg-gray-200 transition-all",
            !canUndo && "opacity-50 cursor-not-allowed"
          )}
          disabled={!canUndo}
        >
          <UndoIcon />
          <span className="absolute hidden group-hover:block bg-gray-800 text-white text-xs rounded py-1 px-2 -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
            Ctrl+Z / Cmd+Z
          </span>
        </button>
        <button
          onClick={handleRedo}
          title="Redo (Ctrl+Y / Cmd+Y)"
          className={clsx(
            "relative group p-2 rounded hover:bg-gray-200 transition-all",
            !canRedo && "opacity-50 cursor-not-allowed"
          )}
          disabled={!canRedo}
        >
          <RedoIcon />
          <span className="absolute hidden group-hover:block bg-gray-800 text-white text-xs rounded py-1 px-2 -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
            Ctrl+Y / Cmd+Y
          </span>
        </button>
      </div>
    </div>
  );
}
