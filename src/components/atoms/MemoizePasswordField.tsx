import { memo } from "react";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import { EyeCloseIcon, EyeIcon } from "@/src/icons";

interface PasswordInputFieldProps {
  label: string;
  value: string;
  placeholder: string;
  showPassword: boolean;
  onChange: (value: string) => void;
  togglePassword: () => void;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  name?: string;
}

const PasswordInputField = memo(
  ({
    label,
    value,
    placeholder,
    showPassword,
    onChange,
    togglePassword,
    disabled = false,
    required = false,
    name,
    id,
  }: PasswordInputFieldProps) => {
    return (
      <div>
        <Label htmlFor={id}>
          {label}
          {required && <span className="text-error-500">*</span>}
        </Label>
        <div className="relative">
          <Input
            name={name}
            type={showPassword ? "text" : "password"}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
          />
          <span
            onClick={togglePassword}
            className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
          >
            {showPassword ? (
              <EyeIcon className="fill-gray-500 dark:fill-gray-400" />
            ) : (
              <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400" />
            )}
          </span>
        </div>
      </div>
    );
  }
);

PasswordInputField.displayName = "PasswordInputField";
export default PasswordInputField;
