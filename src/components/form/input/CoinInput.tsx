import React, { useState, useEffect, useCallback, useMemo } from "react";
import Span from "../../atoms/Span";
import Label from "../Label";
import Button from "../../ui/button/Button";
import Input from "./InputField";
import { ChapterCoin } from "@/src/lib/dtos/novel-dto";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Calendar,
  Coins,
  ContainerIcon,
  Equal,
  FileAudio,
  List,
  Settings,
} from "lucide-react";
import ContainerIcons from "../../atoms/ContainerIcon";
import { date } from "zod";
import { ChildrenProps } from "@/src/types";
import { Badge } from "@/components/ui/badge";
import { useDebounce } from "@/src/hooks/useDebounce";

interface CoinInputProps {
  chapters: ChapterCoin[];
  defaultCoinValue?: number;
  onChange: (chapterCoins: ChapterCoin[]) => void;
  maxCoinPerChapter?: number;
  minCoinPerChapter?: number;
  className?: string;
  disabled: boolean;
}

export const CoinInput: React.FC<CoinInputProps> = ({
  chapters,
  defaultCoinValue = 0,
  onChange,
  maxCoinPerChapter = 500,
  minCoinPerChapter = 0,
  disabled,
  className = "",
}) => {
  const { debounce } = useDebounce();
  const [uniformCoinValue, setUniformCoinValue] = useState(defaultCoinValue);
  const [customCoins, setCustomCoins] = useState<
    Record<
      number,
      {
        coins: number;
        chapter_audio?: string | null;
      }
    >
  >(
    chapters.reduce(
      (acc, ch) => {
        acc[ch.chapter_id] = {
          coins: ch.coins,
          chapter_audio: ch.chapter_audio ?? null,
        };
        return acc;
      },
      {} as Record<number, { coins: number; chapter_audio: string | null }>
    )
  );

  const [coinStrategy, setCoinStrategy] = useState<"uniform" | "custom">(
    "custom"
  );
  const [isExpanded, setIsExpanded] = useState(false);

  // Calculate total coins
  const calculateTotalCoins = useMemo(() => {
    if (coinStrategy === "uniform") {
      return uniformCoinValue * chapters.length;
    }
    return chapters.reduce((sum, ch) => {
      return sum + (customCoins[ch.chapter_id].coins || uniformCoinValue);
    }, 0);
  }, [coinStrategy, uniformCoinValue, customCoins, chapters]);

  // Update parent with chapter coins
  useEffect(() => {
    const chapterCoins: ChapterCoin[] = chapters.map((ch) => ({
      chapter_id: ch.chapter_id,
      coins:
        coinStrategy === "uniform"
          ? uniformCoinValue
          : (customCoins[ch.chapter_id]?.coins ?? uniformCoinValue),
      chapter_audio:
        coinStrategy === "custom"
          ? (customCoins[ch.chapter_id]?.chapter_audio ?? null)
          : (customCoins[ch.chapter_id]?.chapter_audio ??
            ch.chapter_audio ??
            null),
    }));

    onChange(chapterCoins);
  }, [coinStrategy, uniformCoinValue, customCoins, chapters, onChange]);

  // Handle uniform coin change
  const handleUniformCoinChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = Math.min(
        maxCoinPerChapter,
        Math.max(
          minCoinPerChapter,
          parseInt(e.target.value) || minCoinPerChapter
        )
      );
      setUniformCoinValue(value);
    },
    [maxCoinPerChapter, minCoinPerChapter]
  );

  const handleCustomCoinChange = useCallback(
    debounce((chapter_id: number, value: string) => {
      const numValue = parseInt(value);
      const validatedValue = isNaN(numValue) ? uniformCoinValue : numValue;

      // : Math.min(maxCoinPerChapter, Math.max(minCoinPerChapter, numValue));
      // console.log("🚀 ~ CoinInput ~ validatedValue:", validatedValue);

      setCustomCoins((prev) => ({
        ...prev,
        [chapter_id]: {
          ...prev[chapter_id],
          coins: validatedValue,
        },
      }));
    }, 300),
    [uniformCoinValue, maxCoinPerChapter, minCoinPerChapter]
  );

  // Handle strategy change
  const handleStrategyChange = useCallback((strategy: "uniform" | "custom") => {
    setCoinStrategy(strategy);
    setIsExpanded(strategy === "custom");
  }, []);

  // Filter custom coins that differ from uniform value
  const customCoinEntries = Object.entries(customCoins)
    .filter(([_, coin]) => coin.coins !== uniformCoinValue)
    .sort(([a], [b]) => parseInt(a) - parseInt(b));

  const handleAudioChange = useCallback(
    (chapter_id: number, audioUrl: string) => {
      if (coinStrategy !== "custom") return;

      setCustomCoins((prev) => ({
        ...prev,
        [chapter_id]: {
          ...prev[chapter_id],
          chapter_audio: audioUrl,
        },
      }));
    },
    [coinStrategy]
  );

  return (
    <Layout>
      <TaglineHeader />
      <div className="space-y-6">
        <div className="space-y-3">
          <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Pricing Strategy
          </Label>
          <div className="flex gap-2">
            <motion.button
              type="button"
              onClick={() => handleStrategyChange("uniform")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                coinStrategy === "uniform"
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              <Equal className="h-4 w-4" />
              Uniform Pricing
            </motion.button>
            <motion.button
              type="button"
              onClick={() => handleStrategyChange("custom")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                coinStrategy === "custom"
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              <Settings className="h-4 w-4" />
              Custom Pricing
            </motion.button>
          </div>
        </div>

        {coinStrategy === "uniform" ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Coins per Chapter
                </Label>
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {uniformCoinValue} coins
                </span>
              </div>
              <input
                type="range"
                min={minCoinPerChapter}
                max={maxCoinPerChapter}
                value={uniformCoinValue}
                onChange={handleUniformCoinChange}
                disabled={disabled}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>{minCoinPerChapter} coin</span>
                <span>{maxCoinPerChapter} coins</span>
              </div>
            </div>
          </motion.div>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <motion.button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                whileHover={{ scale: 1.02 }}
                className="flex w-full items-center justify-between rounded-lg bg-gray-50 p-3 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              >
                <div className="flex items-center gap-2">
                  <List className="h-4 w-4" />
                  <span>Custom Chapter Pricing</span>
                </div>
                <motion.span
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  ▼
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 gap-3  max-h-[32rem] overflow-y-auto p-2 custom-scrollbar">
                      {chapters
                        .sort((a, b) => {
                          const aTime = a.created_at
                            ? new Date(a.created_at).getTime()
                            : Infinity;
                          const bTime = b.created_at
                            ? new Date(b.created_at).getTime()
                            : Infinity;
                          return aTime - bTime;
                        })
                        .map((ch, index) => (
                          <motion.div
                            key={ch.chapter_id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm transition-all hover:shadow-md dark:border-gray-700"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <ContainerIcons
                                  variant="blue"
                                  className="h-10 w-10"
                                >
                                  <BookOpen className="h-3.5 w-3.5" />
                                </ContainerIcons>
                                <span className="text-sm font-medium">
                                  Chapter {index + 1}
                                </span>
                              </div>
                              <Badge variant="outline" className="text-xs">
                                #{index + 1}
                              </Badge>
                            </div>

                            {ch.title && (
                              <div className="line-clamp-2 text-sm text-muted-foreground">
                                {ch.title}
                              </div>
                            )}

                            <div className="mt-2 flex items-center gap-3">
                              <div className="relative flex-1">
                                <ContainerIcons
                                  variant="gray"
                                  // size="sm"
                                  className="absolute top-1/2 -translate-y-1/2 h-10 w-10"
                                >
                                  <Coins className="h-3.5 w-3.5" />
                                </ContainerIcons>

                                <Input
                                  type="number"
                                  min={minCoinPerChapter.toString()}
                                  max={maxCoinPerChapter.toString()}
                                  // value={
                                  //   customCoins[ch.chapter_id] ??
                                  //   uniformCoinValue
                                  // }

                                  defaultValue={
                                    customCoins[ch.chapter_id].coins ??
                                    uniformCoinValue
                                  }
                                  onChange={(e) =>
                                    handleCustomCoinChange(
                                      ch.chapter_id,
                                      e.target.value
                                    )
                                  }
                                  disabled={disabled}
                                  className="h-9 pl-12 pr-3 text-sm"
                                />
                              </div>
                              <span className="text-sm text-muted-foreground whitespace-nowrap">
                                coins
                              </span>
                            </div>
                            <div>
                              <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Audio Synopsis (Optional)
                              </Label>
                              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                                URL to the audio version of the synopsis
                              </p>
                              <motion.div className="relative">
                                <Input
                                  type="url"
                                  defaultValue={
                                    customCoins[ch.chapter_id].chapter_audio ??
                                    undefined
                                  }
                                  onChange={(e) =>
                                    handleAudioChange(
                                      ch.chapter_id,
                                      e.target.value
                                    )
                                  }
                                  placeholder="https://example.com/audio-synopsis.mp3"
                                  className="pl-[62px]"
                                />
                                <span className="absolute left-0 top-1/2 -translate-y-1/2 border-r border-gray-200 px-3.5 py-3 text-gray-500 dark:border-gray-800 dark:text-gray-400">
                                  <FileAudio className="h-4 w-4 text-gray-400" />
                                </span>
                              </motion.div>
                            </div>
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <Badge
                                variant="secondary"
                                className="flex items-center gap-1"
                              >
                                <Calendar className="h-3.5 w-3.5" />
                                {ch.created_at ? (
                                  <span>
                                    {new Date(
                                      ch.created_at
                                    ).toLocaleDateString()}
                                  </span>
                                ) : (
                                  <span>No date</span>
                                )}
                              </Badge>
                              <Badge variant={"default"}>
                                ID:{ch.chapter_id}
                              </Badge>
                            </div>
                          </motion.div>
                        ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        )}

        <motion.div
          whileHover={{ scale: 1.01 }}
          className="rounded-lg border border-blue-100 bg-blue-50 p-4 dark:border-blue-900/30 dark:bg-blue-900/20"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Coins className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Total Coin Cost
              </span>
            </div>
            <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
              {calculateTotalCoins} coins
            </span>
          </div>

          {coinStrategy === "custom" && customCoinEntries.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-3 space-y-2"
            >
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Customized Chapters:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {customCoinEntries.map(([chapter_id, coin]) => (
                  <motion.div
                    key={chapter_id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center justify-between rounded bg-white px-2 py-1 text-xs shadow-xs dark:bg-gray-700"
                  >
                    <span className="text-gray-700 dark:text-gray-300">
                      Ch. {chapter_id}
                    </span>
                    <span className="font-medium text-blue-600 dark:text-blue-400">
                      {coin.coins} coins
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </Layout>
  );
};
export default React.memo(CoinInput);

const TaglineHeader = () => (
  <div className="flex items-center gap-3">
    <ContainerIcons>
      <Coins className="h-5 w-5" />
    </ContainerIcons>
    <div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        Chapter Pricing
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Set coin values for each chapter
      </p>
    </div>
  </div>
);

const Layout = ({
  children,
  className,
}: ChildrenProps & { className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className={`space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800 ${className}`}
  >
    {children}
  </motion.div>
);
