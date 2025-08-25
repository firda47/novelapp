/**
 * A skeleton component that displays a grid of novel cards.
 * The grid displays 8 novel cards, each with a cover image, title, author, and
 * some stats. The component is animated to give a loading effect.
 *
 * @returns A JSX element representing the novel grid skeleton component.
 */

export default function GridNovelSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-[3/4] rounded-lg bg-gray-200 dark:bg-gray-700"></div>
          <div className="mt-3 space-y-2">
            <div className="h-4 rounded bg-gray-200 dark:bg-gray-700"></div>
            <div className="h-4 w-3/4 rounded bg-gray-200 dark:bg-gray-700"></div>
            <div className="h-3 rounded bg-gray-200 dark:bg-gray-700"></div>
            <div className="h-3 rounded bg-gray-200 dark:bg-gray-700"></div>
            <div className="h-3 w-1/2 rounded bg-gray-200 dark:bg-gray-700"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
