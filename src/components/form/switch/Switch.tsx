"use client";
import React, { useState } from "react";

interface SwitchProps {
  label?: string;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  color?: "blue" | "gray" | "red"; // Added prop to toggle color theme
  id?: string;
}

const Switch: React.FC<SwitchProps> = ({
  label,
  defaultChecked = false,
  disabled = false,
  onChange,
  color = "blue", // Default to blue color
  id,
}) => {
  const [isChecked, setIsChecked] = useState(defaultChecked);

  const handleToggle = () => {
    if (disabled) return;
    const newCheckedState = !isChecked;
    setIsChecked(newCheckedState);
    if (onChange) {
      onChange(newCheckedState);
    }
  };

  const baseColors = {
    blue: {
      background: isChecked ? "bg-brand-500" : "bg-gray-200 dark:bg-white/10", // Blue version
      knob: isChecked ? "translate-x-full bg-white" : "translate-x-0 bg-white",
    },
    gray: {
      background: isChecked
        ? "bg-gray-800 dark:bg-white/10"
        : "bg-gray-200 dark:bg-white/10", // Gray version
      knob: isChecked ? "translate-x-full bg-white" : "translate-x-0 bg-white",
    },
    red: {
      background: isChecked ? "bg-red-500" : "bg-gray-200 dark:bg-white/10",
      knob: isChecked ? "translate-x-full bg-white" : "translate-x-0 bg-white",
    },
  };

  return (
    <label
      id={id}
      className={`flex cursor-pointer select-none items-center gap-3 text-sm font-medium ${
        disabled ? "text-gray-400" : "text-gray-700 dark:text-gray-400"
      }`}
      onClick={handleToggle} // Toggle when the label itself is clicked
    >
      <div className="relative">
        <div
          className={`block transition duration-150 ease-linear h-6 w-11 rounded-full ${
            disabled
              ? "bg-gray-100 pointer-events-none dark:bg-gray-800"
              : baseColors[color].background
          }`}
        ></div>
        <div
          className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full shadow-theme-sm duration-150 ease-linear transform ${baseColors[color].knob}`}
        ></div>
      </div>
      {label}
    </label>
  );
};

export default Switch;
