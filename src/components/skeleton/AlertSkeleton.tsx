import React from "react";

const AlertSkeleton: React.FC = () => {
  return (
    <div className="rounded-xl border p-4 bg-gray-100 dark:bg-gray-800">
      <div className="flex flex-row items-start gap-3">
        <div className="h-2.5 bg-gray-300 rounded-full dark:bg-gray-600 w-8"></div>
        <div className="flex-1">
          <div className="h-2.5 bg-gray-300 rounded-full dark:bg-gray-600 w-full"></div>
          <div className="h-2.5 ms-2 bg-gray-200 rounded-full dark:bg-gray-700 w-80 mt-2"></div>
          <div className="h-2.5 bg-gray-300 rounded-full dark:bg-gray-600 w-full mt-2"></div>
        </div>
      </div>
    </div>
  );
};

export default AlertSkeleton;
