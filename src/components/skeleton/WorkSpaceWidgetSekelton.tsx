export function WorkSpaceWidgetSkeleton() {
  return (
    <div
      role="status"
      className="mx-auto mb-10 w-full max-w-60 rounded-2xl bg-gray-50 px-4 py-5 text-center dark:bg-white/[0.03] animate-pulse"
    >
      <div className="mx-auto mb-2 h-4 w-32 rounded bg-gray-300 dark:bg-gray-600" />
      <div className="mx-auto mb-4 space-y-2">
        <div className="mx-auto h-3 w-60 rounded bg-gray-200 dark:bg-gray-700" />
        <div className="mx-auto h-3 w-52 rounded bg-gray-200 dark:bg-gray-700" />
        <div className="mx-auto h-3 w-40 rounded bg-gray-200 dark:bg-gray-700" />
      </div>
      <div className="mx-auto h-10 w-full max-w-[200px] rounded-lg bg-gray-200 dark:bg-gray-700" />
    </div>
  );
}
