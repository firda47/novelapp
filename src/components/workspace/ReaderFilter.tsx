// components/ContentFilter.tsx
"use client";

import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { toast } from "sonner";
import Label from "../form/Label";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import { analyzeChapterContent } from "@/src/utils/analyzeChapterContent";
import {
  ChapterResponse,
  ChapterWorkSpaceResponse,
} from "@/src/lib/dtos/novel-dto";
import { AlertTriangle, CheckCircle, Loader2, Search } from "lucide-react";

interface Chapter {
  id: string;
  name: string;
  documents?: string;
}

interface AnalysisEntry {
  word: string;
  sentences: string[];
}

interface SensitiveContent {
  sentence: string;
  reason: string;
}

interface AnalysisResult {
  chapterId: number;
  chapterName: string;
  wordCount: number;
  paragraphCount: number;
  headerCount: number;
  forbiddenWords: AnalysisEntry[];
  sensitiveContent: SensitiveContent[];
}

interface ContentFilterProps {
  chapters: ChapterWorkSpaceResponse[];
  role: "admin" | "user" | "creator" | "official";
}

export default function ContentFilter({ chapters, role }: ContentFilterProps) {
  const [keywords, setKeywords] = useState("");
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Handle analysis based on role
  const handleAnalyze = useCallback(async () => {
    setIsAnalyzing(true);
    try {
      const words = keywords
        .split(",")
        .map((word) => word.trim().toLowerCase())
        .filter(Boolean);

      if (!words.length) {
        toast.error(
          `Please enter at least one ${role !== "user" && role !== "creator" ? "forbidden word" : "keyword"}`
        );
        return;
      }

      // Simulate analysis delay for better UX
      await new Promise((resolve) => setTimeout(resolve, 800));

      const results = chapters
        .map((chapter) => {
          if (!chapter.content) return null;

          // For admin, include hate speech words; for user, only use input keywords
          const analysisWords =
            role === "admin" || role === "official" ? words : words;
          const analysis = analyzeChapterContent(
            chapter.content,
            analysisWords
          );

          return {
            chapterId: chapter.id,
            chapterName: chapter.title,
            wordCount: analysis.wordCount,
            paragraphCount: analysis.paragraphCount,
            headerCount: analysis.headerCount,
            forbiddenWords: analysis.forbiddenWords,
            sensitiveContent:
              role === "admin" || role === "official"
                ? analysis.sensitiveContent
                : [], // Sensitive content only for admin
          };
        })
        .filter(Boolean) as AnalysisResult[];

      setAnalysisResult(results);

      const hasMatches = results.some(
        (result) => result.forbiddenWords.length > 0
      );
      if (role === "admin" || role === "official") {
        const hasIssues = results.some(
          (result) =>
            result.forbiddenWords.length > 0 ||
            result.sensitiveContent.length > 0
        );
        toast[hasIssues ? "error" : "success"](
          hasIssues
            ? "Sensitive content detected. Review the summary below."
            : "No sensitive content detected"
        );
      } else {
        toast[hasMatches ? "success" : "error"](
          hasMatches
            ? "Keywords found in some chapters"
            : "No keywords found in any chapters"
        );
      }
    } finally {
      setIsAnalyzing(false);
    }
  }, [keywords, chapters, role]);

  // Handle input change
  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setKeywords(e.target.value);
    },
    []
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
          <Search className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {role === "admin" || role === "official"
              ? "Content Filter Analysis"
              : "Keyword Search"}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {role === "admin" || role === "official"
              ? "Scan your chapters for forbidden words and sensitive content"
              : "Search for specific keywords in your chapters"}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <Label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            {role === "admin" || role === "official"
              ? "Forbidden Words (comma-separated)"
              : "Search Keywords (comma-separated)"}
          </Label>
          <motion.div whileFocus={{ scale: 1.01 }}>
            <Input
              type="text"
              onChange={handleInputChange}
              placeholder={
                role === "admin" || role === "official"
                  ? "e.g. violence, explicit, hate"
                  : "e.g. love, adventure, mystery"
              }
              className="w-full rounded-lg border-gray-300 bg-gray-50 px-4 py-3 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
            />
          </motion.div>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Enter{" "}
            {role === "admin" || role === "official"
              ? "words or phrases to scan for"
              : "keywords to search for"}
            , separated by commas
          </p>
        </div>

        <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
          <Button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="w-full gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Search className="h-4 w-4" />
                {role === "admin" || role === "official"
                  ? "Analyze Content"
                  : "Search Keywords"}
              </>
            )}
          </Button>
        </motion.div>
      </div>

      <AnimatePresence>
        {analysisResult.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-6 space-y-6"
          >
            <h4 className="text-md font-semibold text-gray-900 dark:text-white">
              {role === "admin" || role === "official"
                ? "Analysis Summary"
                : "Search Results"}
            </h4>

            {analysisResult.map((result) => {
              const hasMatches = result.forbiddenWords.length > 0;
              const hasIssues =
                role === "admin" ||
                (role === "official" &&
                  (hasMatches || result.sensitiveContent.length > 0));
              const statusColor =
                role === "admin" || role === "official"
                  ? hasIssues
                    ? "text-red-500 dark:text-red-400"
                    : "text-green-500 dark:text-green-400"
                  : hasMatches
                    ? "text-green-500 dark:text-green-400"
                    : "text-red-500 dark:text-red-400";
              const statusIcon =
                role === "admin" || role === "official" ? (
                  hasIssues ? (
                    <AlertTriangle className="h-4 w-4" />
                  ) : (
                    <CheckCircle className="h-4 w-4" />
                  )
                ) : hasMatches ? (
                  <CheckCircle className="h-4 w-4" />
                ) : (
                  <AlertTriangle className="h-4 w-4" />
                );

              return (
                <motion.div
                  key={result.chapterId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-700/50"
                >
                  <div className="flex items-center justify-between">
                    <h5 className="text-sm font-medium text-gray-900 dark:text-white">
                      {result.chapterName}
                    </h5>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="text-gray-500 dark:text-gray-400">
                        {result.wordCount} words
                      </span>
                      <span className="text-gray-500 dark:text-gray-400">
                        {result.paragraphCount} paragraphs
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-4">
                    {/* Keywords/Forbidden Words Section */}
                    <div>
                      {hasMatches ? (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="space-y-3"
                        >
                          <div
                            className={`flex items-center gap-2 ${statusColor}`}
                          >
                            {statusIcon}
                            <span className="text-sm font-medium">
                              {role === "admin" || role === "official"
                                ? "Forbidden Words Detected"
                                : "Keywords Found"}
                            </span>
                          </div>
                          <div
                            className={`space-y-3 rounded-lg p-3 ${role === "admin" || role === "official" ? "bg-red-50/50 dark:bg-red-900/20" : "bg-green-50/50 dark:bg-green-900/20"}`}
                          >
                            {result.forbiddenWords.map((entry) => (
                              <div key={entry.word} className="text-sm">
                                <p className="font-medium text-gray-900 dark:text-white">
                                  "{entry.word}" found in{" "}
                                  {entry.sentences.length}{" "}
                                  {entry.sentences.length === 1
                                    ? "sentence"
                                    : "sentences"}
                                </p>
                                <ul className="mt-1 space-y-1 pl-4">
                                  {entry.sentences.map((sentence, idx) => (
                                    <li
                                      key={idx}
                                      className="text-xs text-gray-600 dark:text-gray-300"
                                    >
                                      • {sentence}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      ) : (
                        <div
                          className={`flex items-center gap-2 ${statusColor}`}
                        >
                          {statusIcon}
                          <span className="text-sm">
                            {role === "admin" || role === "official"
                              ? "No forbidden words detected"
                              : "No keywords found"}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Sensitive Content Section (Admin Only) */}
                    {role === "admin" ||
                      (role === "official" && (
                        <div>
                          {result.sensitiveContent.length > 0 ? (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="space-y-3"
                            >
                              <div className="flex items-center gap-2 text-red-500 dark:text-red-400">
                                <AlertTriangle className="h-4 w-4" />
                                <span className="text-sm font-medium">
                                  Sensitive Content Detected
                                </span>
                              </div>
                              <div className="space-y-3 rounded-lg bg-red-50/50 p-3 dark:bg-red-900/20">
                                {result.sensitiveContent.map((entry, idx) => (
                                  <div key={idx} className="text-sm">
                                    <p className="text-gray-900 dark:text-white">
                                      {entry.sentence}
                                    </p>
                                    <p className="text-xs italic text-gray-500 dark:text-gray-400">
                                      {entry.reason}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          ) : (
                            <div className="flex items-center gap-2 text-green-500 dark:text-green-400">
                              <CheckCircle className="h-4 w-4" />
                              <span className="text-sm">
                                No sensitive content detected
                              </span>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
