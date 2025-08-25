import React from "react";
import Checkbox from "../../form/input/Checkbox";
import { capitalizeFirst } from "@/src/utils/text";

interface DropdownCheckboxItemProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  className?: string;
  children: React.ReactNode;
  disabled?: boolean;
}

export const DropdownCheckboxItem: React.FC<DropdownCheckboxItemProps> = ({
  checked,
  onCheckedChange,
  className = "",
  children,
  disabled = false,
}) => {
  return (
    <Checkbox
      checked={checked}
      onChange={onCheckedChange}
      disabled={disabled}
      label={typeof children === "string" ? capitalizeFirst(children) : ""}
    />
  );
};
