// UndoRedoTool.ts
class UndoRedoTool {
  private _editor: any;
  private _undoPlugin: any;

  static get isReadOnlySupported() {
    return true;
  }

  static get toolbox() {
    return {
      title: "Undo/Redo",
      icon: '<svg width="20" height="20" viewBox="0 0 20 20"><path d="M5 8l-3 3 3 3V9h6a4 4 0 000-8H5v3z"/></svg>', // Ikon sederhana untuk undo
    };
  }

  constructor({ api, config }: { api: any; config?: any }) {
    this._editor = api;
    this._undoPlugin = config.undoPlugin; // Terima instance Undo dari config
  }

  render() {
    const container = document.createElement("div");
    container.className = "ce-undoredo-tool flex space-x-2";

    const undoButton = document.createElement("button");
    undoButton.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 6l-2 2 2 2V7h4a3 3 0 000-6H4v2z"/></svg>';
    undoButton.title = "Undo (Ctrl+Z / Cmd+Z)";
    undoButton.className = "ce-undoredo-button p-1 hover:bg-gray-100 rounded";
    undoButton.addEventListener("click", () => {
      if (this._undoPlugin) {
        this._undoPlugin.undo();
      }
    });

    const redoButton = document.createElement("button");
    redoButton.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M12 6l2 2-2 2V7H8a3 3 0 010-6h4v2z"/></svg>';
    redoButton.title = "Redo (Ctrl+Y / Cmd+Y)";
    redoButton.className = "ce-undoredo-button p-1 hover:bg-gray-100 rounded";
    redoButton.addEventListener("click", () => {
      if (this._undoPlugin) {
        this._undoPlugin.redo();
      }
    });

    container.appendChild(undoButton);
    container.appendChild(redoButton);

    return container;
  }

  save() {
    return {};
  }
}

export default UndoRedoTool;
