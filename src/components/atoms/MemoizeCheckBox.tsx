import { memo } from "react";
import Checkbox from "../form/input/Checkbox";
import Label from "../form/Label";

interface CheckboxFieldProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

const CheckboxField = memo(
  ({
    label,
    checked,
    onChange,
    disabled = false,
    className = "flex items-center gap-3",
  }: CheckboxFieldProps) => {
    return (
      <div className={className}>
        <Checkbox
          className="w-5 h-5"
          checked={checked}
          onChange={(e) => onChange(e)}
          disabled={disabled}
        />
        <Label>{label}</Label>
      </div>
    );
  }
);

CheckboxField.displayName = "CheckboxField";
export default CheckboxField;
