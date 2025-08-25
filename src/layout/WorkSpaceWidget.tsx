import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import React, { memo } from "react";

interface WorkSpaceWidgetProps {
  title?: string;
  description?: string;
  buttonText?: string;
  onPressed?: () => void;
}

const WorkSpaceWidget = memo(
  ({
    title = "#1 Creation App",
    description = "The ultimate platform for aspiring authors, offering a seamless writing experience with powerful tools and features.",
    buttonText = "Create New Chapter",
    onPressed,
  }: WorkSpaceWidgetProps) => {
    return (
      <div className="mx-auto mb-10 w-full max-w-60 rounded-2xl bg-gray-50 px-4 py-5 text-center dark:bg-white/[0.03]">
        <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>
        <p className="mb-4 text-gray-500 text-theme-sm dark:text-gray-400">
          {description}
        </p>
        {onPressed && (
          <Button type="button" className="w-full" onClick={onPressed}>
            {buttonText}
            <PlusIcon />
          </Button>
        )}
      </div>
    );
  }
);

export default WorkSpaceWidget;
