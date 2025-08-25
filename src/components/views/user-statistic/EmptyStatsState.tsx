import { BookOpenIcon, FileTextIcon } from "lucide-react";

export function EmptyStatsState({
  title,
  description,
  icon: Icon = FileTextIcon,
  small = false,
}: {
  title: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
  small?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border border-gray-200 bg-white p-${small ? "4" : "8"} text-center dark:border-gray-800 dark:bg-white/[0.03]`}
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
        <Icon className="h-6 w-6 text-gray-500 dark:text-gray-400" />
      </div>
      <h3
        className={`mt-3 text-${small ? "sm" : "lg"} font-medium text-gray-900 dark:text-white/90`}
      >
        {title}
      </h3>
      {description && (
        <p
          className={`mt-2 text-${small ? "xs" : "sm"} text-gray-500 dark:text-gray-400`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
