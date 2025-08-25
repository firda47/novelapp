"use client";

import dynamic from "next/dynamic";
import { Chapter } from "@/src/types/chapter";
import {
  ChapterDetail,
  ChapterWorkSpaceResponse,
} from "@/src/lib/dtos/novel-dto";

const PreviewWorkspace = dynamic(
  () => import("@/src/components/workspace/PreviewWorkspace"),
  { ssr: false }
);

export default function PreviewWorkspaceWrapper({
  chapters,
}: {
  chapters: ChapterWorkSpaceResponse[];
}) {
  return <PreviewWorkspace chapters={chapters} />;
}
