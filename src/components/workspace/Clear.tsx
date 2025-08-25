import { ActionButton } from "./ActionButton";

export function ClearButton({ disabled }: { disabled?: boolean }) {
  return <ActionButton actionType="clear" disabled={disabled} />;
}
