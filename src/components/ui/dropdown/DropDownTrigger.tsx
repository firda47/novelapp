import React, { useState, useRef } from "react";
import { MoreHorizontal } from "lucide-react"; // Ikon dari lucide-react atau library lain
import { Button } from "@/components/ui/button";
import { Dropdown } from "./Dropdown";

interface DropdownMenuTriggerProps {
  children: React.ReactNode;
  className?: string;
}

export const DropdownMenuTrigger: React.FC<DropdownMenuTriggerProps> = ({
  children,
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <Button
        ref={triggerRef}
        variant="ghost"
        className={`h-8 w-8 p-0 dropdown-toggle ${className}`}
        onClick={toggleDropdown}
      >
        <span className="sr-only">Open menu</span>
        <MoreHorizontal className="h-4 w-4" />
      </Button>
      <Dropdown
        className="absolute right-0 mt-2 w-[200px] flex flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark z-10 space-y-2"
        isOpen={isOpen}
        onClose={handleClose}
        // className="w-48"
      >
        {children}
      </Dropdown>
    </div>
  );
};

// Komponen DropdownMenuContent untuk menampung item
interface DropdownMenuContentProps {
  children: React.ReactNode;
  align?: "start" | "end";
  className?: string;
}

export const DropdownMenuContent: React.FC<DropdownMenuContentProps> = ({
  children,
  align = "end",
  className = "",
}) => {
  return (
    <div
      className={`p-1 ${align === "end" ? "right-0" : "left-0"} ${className}`}
    >
      {children}
    </div>
  );
};

// Komponen DropdownMenuLabel untuk label
interface DropdownMenuLabelProps {
  children: React.ReactNode;
  className?: string;
}

export const DropdownMenuLabel: React.FC<DropdownMenuLabelProps> = ({
  children,
  className = "",
}) => {
  return (
    <div className={`px-4 py-2 text-sm font-medium text-gray-900 ${className}`}>
      {children}
    </div>
  );
};

// Komponen DropdownMenuSeparator untuk pemisah
interface DropdownMenuSeparatorProps {
  className?: string;
}

export const DropdownMenuSeparator: React.FC<DropdownMenuSeparatorProps> = ({
  className = "",
}) => {
  return <hr className={`my-1 border-gray-200 ${className}`} />;
};
