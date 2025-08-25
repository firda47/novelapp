import React from "react";

interface TabsSkeletonProps {
  totalTabs?: number;
  tabWidth?: number;
}

const TabsSkeleton: React.FC<TabsSkeletonProps> = ({
  totalTabs = 4,
  tabWidth = 80,
}) => {
  return (
    <div
      className="flex items-center gap-0.5 rounded-lg bg-gray-100 p-0.5 dark:bg-gray-900 w-full animate-pulse"
      role="status"
    >
      {Array.from({ length: totalTabs }).map((_, i) => (
        <div key={i} className="px-3 py-4 w-full flex justify-center">
          <div
            className="h-2.5 rounded-full bg-gray-200 dark:bg-gray-700"
            style={{ width: tabWidth }}
          />
        </div>
      ))}
    </div>
  );
};

export default TabsSkeleton;
