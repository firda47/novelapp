import { ActionButton } from "./ActionButton";

export function UndoButton({ disabled }: { disabled?: boolean }) {
  return <ActionButton actionType="undo" disabled={disabled} />;
}
