import { useChapterGetter } from "@/src/context/ChapterContext";

export default function ReminderChapter() {
  const { activeChapter } = useChapterGetter();

  // Pastikan activeChapter ada sebelum mengakses wordCount
  if (!activeChapter || activeChapter.is_published) {
    return null; // Atau Anda bisa menampilkan pesan lain jika chapter tidak ada
  }

  return (
    <span className="text-sm text-gray-800 dark:text-white/90">
      {activeChapter.word_count >= 6000
        ? "You have met the minimum word count requirement of 6000 words for this chapter submission. Your submission is eligible for approval."
        : `You need at least ${
            6000 - activeChapter.word_count
          } more words to meet the minimum requirement for submission.`}
    </span>
  );
}
