"use client";

import { Undo, Redo, Paintbrush, Paintbrush2 } from "lucide-react";
import { useActionContext } from "@/src/context/ActionContext";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Button } from "@/components/ui/button";
type ActionButtonProps = {
  actionType: "undo" | "redo" | "clear";
  disabled?: boolean;
};

export function ActionButton({ actionType, disabled }: ActionButtonProps) {
  const { undoAction, redoAction, clearAction } = useActionContext();

  // Determine the action and icon based on actionType
  let action;
  let Icon;
  let shortcut;
  let description;

  if (actionType === "undo") {
    action = undoAction;
    Icon = Undo;
    shortcut = "Ctrl+Z / ⌘+Z";
    description = "Revert the last action";
  } else if (actionType === "redo") {
    action = redoAction;
    Icon = Redo;
    shortcut = "Ctrl+Y / ⌘+Y";
    description = "Restore the last undone action";
  } else if (actionType === "clear") {
    action = clearAction;
    Icon = Paintbrush2; // Replace with the actual icon component for clear action
    shortcut = "Ctrl+Shift+C"; // Define a shortcut for clear action
    description = "Clear all actions and reset the editor"; // Description for clear action
  }

  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-lg"
          onClick={action}
          disabled={disabled}
        >
          {/* @ts-ignore */}
          <Icon className="h-4 w-4" />
          <span className="sr-only">{actionType}</span>
        </Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-auto">
        <div className="space-y-1">
          <h4 className="text-sm font-semibold">
            {actionType === "undo"
              ? "Undo"
              : actionType === "redo"
                ? "Redo"
                : "Clear"}{" "}
            Action
          </h4>
          <p className="text-sm">
            {actionType === "undo"
              ? "Revert the last action"
              : actionType === "redo"
                ? "Restore the last undone action"
                : "Clear all actions and reset the editor"}
          </p>
          <div className="text-muted-foreground text-xs font-mono">
            {shortcut}
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
