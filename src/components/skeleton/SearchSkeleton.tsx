export default function SearchSkeleton() {
  return (
    <div className="relative">
      <div role="status" className="animate-pulse w-full">
        {/* Icon placeholder */}
        <div className="absolute -translate-y-1/2 left-4 top-1/2 pointer-events-none">
          <div className="h-5 w-5 bg-gray-200 rounded-full dark:bg-gray-700"></div>
        </div>

        {/* Input field placeholder */}
        <div className="h-11 w-full rounded-lg bg-gray-200 dark:bg-gray-700 xl:w-[430px]"></div>

        {/* Button placeholder */}
        {/* <div className="absolute right-2.5 top-1/2 -translate-y-1/2">
          <div className="flex items-center gap-0.5 rounded-lg bg-gray-300 dark:bg-gray-600 px-[7px] py-[4.5px]">
            <div className="h-3 w-3 bg-gray-400 rounded-full dark:bg-gray-500"></div>
            <div className="h-3 w-3 bg-gray-400 rounded-full dark:bg-gray-500"></div>
          </div>
        </div> */}
      </div>
    </div>
  );
}
