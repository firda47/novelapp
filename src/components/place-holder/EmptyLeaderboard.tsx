import { Trophy } from "lucide-react";

export function EmptyLeaderboard({ isAuthor = false }: { isAuthor?: boolean }) {
  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-6 flex flex-col items-center justify-center min-h-[50vh] text-center">
      <div className="bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 rounded-full p-6 inline-block mb-6">
        <Trophy className="w-16 h-16 text-purple-600 dark:text-purple-400" />
      </div>

      <h2 className="text-2xl md:text-3xl font-bold mb-3">
        {isAuthor ? "No Novels on Leaderboard Yet" : "Leaderboard is Empty"}
      </h2>

      <p className="text-gray-600 dark:text-gray-400 max-w-lg mb-6">
        {isAuthor
          ? "Publish more novels and engage with readers to appear on the leaderboard!"
          : "Check back later to see the top performing novels."}
      </p>
    </div>
  );
}
