"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { NovelDetailResponse } from "@/src/lib/dtos/novel-dto";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { LeaderboardShortNovelResponse } from "@/src/lib/dtos/leaderboard-short-novels-dto";
import { TransitionIcon } from "../../atoms/TransitionIcon";
import { DynamicLoadingIndicator } from "../../ui/loading/LoadingIndicator";
import { Link2 } from "lucide-react";

interface LeaderboardProps {
  novels: LeaderboardShortNovelResponse[];
}

const getMedalColor = (position: number) => {
  switch (position) {
    case 1:
      return "bg-gradient-to-b from-yellow-400 to-yellow-600 dark:from-yellow-500 dark:to-yellow-700";
    case 2:
      return "bg-gradient-to-b from-gray-300 to-gray-400 dark:from-gray-400 dark:to-gray-500";
    case 3:
      return "bg-gradient-to-b from-amber-600 to-amber-800 dark:from-amber-700 dark:to-amber-900";
    default:
      return "bg-gradient-to-b from-blue-400 to-blue-600 dark:from-blue-500 dark:to-blue-700";
  }
};

const getHeight = (position: number) => {
  switch (position) {
    case 1:
      return "h-56 md:h-72";
    case 2:
      return "h-48 md:h-64";
    case 3:
      return "h-40 md:h-56";
    default:
      return "h-32 md:h-48";
  }
};

const PodiumCard: React.FC<{
  novel: LeaderboardShortNovelResponse;
  position: number;
}> = ({ novel, position }) => {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -10 }}
          transition={{
            duration: 0.5,
            delay: position * 0.1,
            hover: { duration: 0.2 },
          }}
          className={`relative flex flex-col items-center ${getHeight(
            position
          )} w-full cursor-pointer group`}
        >
          {/* Podium base with shine effect */}
          <div className="relative overflow-hidden w-full h-full">
            <div
              className={`absolute bottom-0 w-full rounded-t-lg ${getMedalColor(
                position
              )} shadow-lg flex flex-col items-center justify-end pb-2 transition-all duration-300 group-hover:shadow-xl`}
            >
              <span className="text-white font-bold text-lg md:text-xl">
                #{position}
              </span>
              {/* Shine effect */}
              <div className="absolute inset-0 overflow-hidden rounded-t-lg">
                <div className="absolute top-0 left-0 w-full h-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>

            {/* Decorative elements */}
            {position === 1 && (
              <>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-yellow-300/50 dark:bg-yellow-400/30 rounded-full blur-sm"></div>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-yellow-200/30 dark:bg-yellow-300/20 rounded-full blur-sm"></div>
              </>
            )}
          </div>

          {/* Avatar with floating effect */}
          <motion.div
            className="absolute -top-8 md:-top-12"
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: position * 0.2,
            }}
          >
            <Avatar className="h-16 w-16 md:h-20 md:w-20 border-4 border-white dark:border-gray-800 shadow-md group-hover:scale-105 group-hover:shadow-lg transition-all duration-300">
              <AvatarImage
                src={novel.novel_cover || "/placeholder-cover.jpg"}
                alt={novel.novel_title}
                className="group-hover:brightness-110 transition-all duration-300"
              />
              <AvatarFallback className="bg-gray-200 dark:bg-gray-700">
                {novel.novel_title.charAt(0)}
              </AvatarFallback>
            </Avatar>
          </motion.div>
        </motion.div>
      </HoverCardTrigger>
      <HoverCardContent
        className="w-80 bg-background border-border shadow-lg"
        side={position === 1 ? "top" : "bottom"}
      >
        <div className="flex flex-col space-y-3">
          <div className="flex items-center space-x-4">
            <Avatar className="h-12 w-12 border border-border">
              <AvatarImage src={novel.novel_cover} className="object-cover" />
              <AvatarFallback className="bg-muted">
                {novel.novel_title.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h4 className="text-sm font-semibold text-foreground">
                {novel.novel_title}
              </h4>
              <p className="text-xs text-muted-foreground">
                by {novel.novel_pen_name}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="secondary" className="text-xs">
              {novel.novel_status}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {novel.novel_gender_target}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {novel.novel_total_chapters} chapters
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {novel.novel_description}
          </p>
          <Button asChild variant="outline" size="sm" className="mt-2 w-full">
            <Link
              href={`/dashboard/novels/${novel.source_user_id}/${novel.source_novel_id}/reading`}
            >
              <DynamicLoadingIndicator>
                <Link2 className="mr-2 h-4 w-4" />
              </DynamicLoadingIndicator>
              View Short Novels
            </Link>
          </Button>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
};
export const Leaderboard: React.FC<LeaderboardProps> = ({ novels }) => {
  const topNovels = novels.slice(0, 4);
  const restNovels = novels.slice(4);

  return (
    <>
      <div className="w-full max-w-6xl mx-auto p-4 md:p-6 ">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center lg:hidden">
          Novel Leaderboard
        </h2>

        {/* Podium Section */}
        <div className="mb-12">
          <div className="grid grid-cols-4 gap-2 md:gap-4 items-end justify-center h-64">
            {topNovels.map((novel, index) => (
              <div
                key={novel.source_novel_id}
                className={`flex flex-col items-center ${
                  index === 0 ? "order-2" : index === 1 ? "order-1" : "order-3"
                }`}
              >
                <PodiumCard novel={novel} position={index + 1} />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <p className="mt-2 text-sm font-medium text-center line-clamp-1 max-w-[100px]">
                      {novel.novel_title}
                    </p>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{novel.novel_title}</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            ))}
          </div>
        </div>
        {/* Table Section */}
      </div>
      <div className="rounded-lg border bg-background shadow-sm mt-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[60px]">Rank</TableHead>
              <TableHead>Novel</TableHead>
              <TableHead>Author</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Chapters</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {restNovels.map((novel, index) => (
              <TableRow key={novel.source_novel_id}>
                <TableCell className="font-medium">{index + 5}</TableCell>
                <TableCell>
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={novel.novel_cover} />
                      <AvatarFallback>
                        {novel.novel_title.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <Button asChild variant="link">
                        <Link
                          href={`/dashboard/novels/${novel.source_user_id}/${novel.source_novel_id}/reading`}
                        >
                          <DynamicLoadingIndicator>
                            <Link2 className="mr-2 h-4 w-4" />
                          </DynamicLoadingIndicator>
                          <p className="text-sm font-medium leading-none">
                            {novel.novel_title}
                          </p>
                        </Link>
                      </Button>
                      <p className="text-sm text-muted-foreground">
                        {novel.novel_gender_target}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{novel.novel_pen_name}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      novel.novel_status === "completed"
                        ? "default"
                        : "secondary"
                    }
                  >
                    {novel.novel_status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  {novel.novel_total_chapters}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
};
