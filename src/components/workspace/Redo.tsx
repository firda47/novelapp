import { ActionButton } from "./ActionButton";

export function RedoButton({ disabled }: { disabled?: boolean }) {
  return <ActionButton actionType="redo" disabled={disabled} />;
}
