"use client";
import React, { useState, useRef, useEffect, useMemo } from "react";

export interface MultiSelectOption {
  value: string;
  text: string;
  selected: boolean;
}

interface MultiSelectProps {
  label: string;
  options: MultiSelectOption[];
  defaultSelected?: string[];
  onChange?: (selected: string[]) => void;
  disabled?: boolean;
  maxVisibleItems?: number;
  id?: string;
  name?: string;
}

const MultiSelect: React.FC<MultiSelectProps> = ({
  label,
  options,
  defaultSelected = [],
  onChange,
  disabled = false,
  maxVisibleItems = 3,
  id,
  name,
}) => {
  const [selectedOptions, setSelectedOptions] =
    useState<string[]>(defaultSelected);
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Focus input when dropdown opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const toggleDropdown = () => {
    if (disabled) return;
    setIsOpen((prev) => !prev);
  };

  const handleSelect = (optionValue: string) => {
    const newSelectedOptions = selectedOptions.includes(optionValue)
      ? selectedOptions.filter((value) => value !== optionValue)
      : [...selectedOptions, optionValue];

    setSelectedOptions(newSelectedOptions);
    if (onChange) onChange(newSelectedOptions);
  };

  const removeOption = (value: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newSelectedOptions = selectedOptions.filter((opt) => opt !== value);
    setSelectedOptions(newSelectedOptions);
    if (onChange) onChange(newSelectedOptions);
  };

  const clearAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedOptions([]);
    if (onChange) onChange([]);
  };

  const filteredOptions = options.filter((option) =>
    option.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedValuesText = selectedOptions.map(
    (value) => options.find((option) => option.value === value)?.text || value
  );

  const visibleItems = selectedValuesText.slice(0, maxVisibleItems);
  const hiddenItemsCount = selectedValuesText.length - maxVisibleItems;

  return (
    <div className="w-full" ref={dropdownRef}>
      <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
        {label}
      </label>

      <div className="relative z-20 inline-block w-full">
        <div className="relative flex flex-col items-center">
          <div
            onClick={toggleDropdown}
            className={`w-full cursor-default ${
              disabled ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <div
              className={`flex h-11 rounded-lg border border-gray-300 py-1.5 pl-3 pr-3 shadow-theme-xs transition focus-within:border-brand-300 focus-within:shadow-focus-ring dark:border-gray-700 dark:bg-gray-900 dark:focus-within:border-brand-300 ${
                isOpen
                  ? "border-brand-300 shadow-focus-ring dark:border-brand-300"
                  : ""
              }`}
            >
              <div className="flex flex-wrap flex-auto gap-2 overflow-hidden">
                {visibleItems.map((text, index) => (
                  <div
                    key={index}
                    className="flex items-center rounded-full border border-gray-200 bg-gray-100 py-1 pl-2.5 pr-2 text-sm text-gray-800 transition-all hover:bg-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white/90 dark:hover:bg-gray-700"
                  >
                    <span className="truncate max-w-[120px]">{text}</span>
                    <button
                      onClick={(e) => removeOption(selectedOptions[index], e)}
                      className="ml-1.5 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                    >
                      ×
                    </button>
                  </div>
                ))}

                {hiddenItemsCount > 0 && (
                  <div className="flex items-center rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-800 dark:bg-gray-800 dark:text-white/90">
                    +{hiddenItemsCount} more
                  </div>
                )}

                {selectedOptions.length === 0 && !isOpen && (
                  <div className="flex items-center h-full text-gray-500 dark:text-gray-400">
                    Select options...
                  </div>
                )}

                {isOpen && (
                  <input
                    ref={inputRef}
                    type="text"
                    placeholder="Search options..."
                    className="flex-grow min-w-[100px] h-full p-1 text-sm bg-transparent border-0 outline-none placeholder:text-gray-500 dark:placeholder:text-gray-400"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                  />
                )}
              </div>

              <div className="flex items-center space-x-2 pl-1">
                {selectedOptions.length > 0 && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
                  >
                    ×
                  </button>
                )}
                <button
                  type="button"
                  onClick={toggleDropdown}
                  className="w-5 h-5 text-gray-700 transition-transform duration-200 dark:text-gray-400"
                >
                  <svg
                    className={`stroke-current transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4.79175 7.39551L10.0001 12.6038L15.2084 7.39551"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {isOpen && (
            <div className="absolute left-0 z-40 w-full mt-1 overflow-y-auto bg-white rounded-lg shadow-lg top-full max-h-60 dark:bg-gray-900 dark:shadow-lg-dark">
              {filteredOptions.length === 0 ? (
                <div className="p-3 text-sm text-center text-gray-500 dark:text-gray-400">
                  No options found
                </div>
              ) : (
                <div className="py-1">
                  {filteredOptions.map((option, index) => (
                    <div
                      key={index}
                      className={`px-3 py-2 text-sm cursor-pointer transition-colors ${
                        selectedOptions.includes(option.value)
                          ? "bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200"
                          : "hover:bg-gray-100 text-gray-800 dark:hover:bg-gray-800 dark:text-gray-200"
                      }`}
                      onClick={() => handleSelect(option.value)}
                    >
                      <div className="flex items-center">
                        <input
                          name={name}
                          id={id}
                          type="checkbox"
                          checked={selectedOptions.includes(option.value)}
                          readOnly
                          className="w-4 h-4 mr-2 text-blue-600 border-gray-300 rounded focus:ring-blue-500 dark:border-gray-600"
                        />
                        <span>{option.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Selected options summary (optional) */}
      {selectedOptions.length > maxVisibleItems && !isOpen && (
        <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          {selectedOptions.length} selected
        </div>
      )}
    </div>
  );
};

export default MultiSelect;
