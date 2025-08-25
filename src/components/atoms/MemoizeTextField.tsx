import { memo } from "react";
import Label from "../form/Label";
import Input from "../form/input/InputField";

interface TextInputFieldProps {
  label: string;
  id: string;
  name: string;
  type: string;
  //   value: string | number;
  placeholder: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

const TextInputField = memo(
  ({
    label,
    id,
    name,
    type,
    placeholder,
    onChange,
    disabled = false,
    required = false,
    className = "",
  }: TextInputFieldProps) => {
    return (
      <div className={className}>
        <Label htmlFor={id}>
          {label}
          {required && <span className="text-error-500">*</span>}
        </Label>
        <Input
          type={type}
          id={id}
          name={name}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
        />
      </div>
    );
  }
);

TextInputField.displayName = "TextInputField";
export default TextInputField;
