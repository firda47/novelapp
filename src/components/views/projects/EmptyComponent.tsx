import { Button } from "@/components/ui/button";
import { BoxIcon, PlusIcon } from "lucide-react";

const EmptyComponent = ({
  title,
  subTitle,
  onPressed,
}: {
  title: string;
  subTitle?: string;
  onPressed?: () => void;
}) => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
      <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
        <BoxIcon className="text-gray-800 size-6 dark:text-white/90" />
      </div>

      <div className="flex flex-col items-center justify-center gap-3 mt-5">
        <div className="">
          <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
            {title}
          </h4>
          {subTitle && (
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {subTitle}
            </span>
          )}
        </div>
        {onPressed && (
          <Button
            onClick={onPressed}
            size="sm"
            className="bg-gray-800 dark:bg-white/90"
          >
            Add
            <PlusIcon></PlusIcon>
          </Button>
        )}
      </div>
    </div>
  );
};

export default EmptyComponent;
