"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import dynamic from "next/dynamic";
import { useActionContext } from "@/src/context/ActionContext";
import {
  useChapterGetter,
  useChapterSetter,
} from "@/src/context/ChapterContext";
import { useLoadingContext } from "@/src/context/LoadingContext";
import { calculateDocumentStats } from "@/src/utils/calculateDocumentStats";
import { ChapterWorkSpaceResponse } from "@/src/lib/dtos/novel-dto";
import { isSignificantChange } from "@/src/utils/editor-js";
import { updateChapterNovelAction } from "@/src/lib/action/novel-action";
import { PlaceHolderEmpytList } from "../place-holder/EmptyNovels";
import EditorOverviewGuide from "../place-holder/WorkspaceOverview";
interface ChapterContentProps {
  novelId: string;
  chapterId: string;
}

const EditorClient = dynamic(
  () => import("@/src/components/workspace/EditorWorkSpace"),
  { ssr: false }
);
const dummyDoc = {
  time: Date.now(),
  blocks: [
    {
      id: "CYwwK5u3sm",
      type: "header",
      data: { text: "First Chapter", level: 1 },
    },

    {
      id: "5DPd54jdAW",
      type: "paragraph",
      data: { text: "pada Permata Kali saya akan menjamah" },
    },
    {
      id: "7AP9741d4W",
      type: "paragraph",
      data: { text: "pada Permata Kali saya akan menjamah" },
    },
  ],
  version: "2.31.0-rc.7",
};

// TODO: ALREADY SOLVE WITH UNSAVED
export default function ChapterContent({
  novelId,
  chapterId,
}: {
  novelId: string;
  chapterId: string;
}) {
  // console.log("RENDER CHAPTER CONTENT");
  const { chapters, session } = useChapterGetter();
  const { setChapters } = useChapterSetter();
  const { setTriggerAction } = useActionContext();
  const { setLoading } = useLoadingContext();
  const chapter = chapters.find((ch) => ch.id === Number(chapterId));

  const [fileData, setFileData] = useState<
    ChapterWorkSpaceResponse["content"] | undefined
  >(chapter?.content);
  const latestEditorData = useRef<any>(null);
  const lastSavedData = useRef<ChapterWorkSpaceResponse["content"] | null>(
    chapter?.content || null
  );
  const unsavedData = useRef<string | null>(null);

  const updateEditorData = useCallback((data: any) => {
    latestEditorData.current = data;
    unsavedData.current = JSON.stringify(data);
  }, []);

  const handleSave = useCallback(
    async (data: any) => {
      setLoading(true);
      // console.log("DATA", data);
      if (!data || !data.blocks) {
        console.warn("Data tidak valid untuk disimpan:", data);
        toast.error("Data not valid for saving");
        setLoading(false);
        return;
      }

      let headerBlocks = data.blocks.filter(
        (block: any) => block.type === "header"
      );
      const otherBlocks = data.blocks.filter(
        (block: any) => block.type !== "header"
      );

      if (headerBlocks.length === 0 && lastSavedData.current) {
        try {
          // console.log("lastSavedData.current", lastSavedData.current);
          const lastData = JSON.parse(lastSavedData.current);
          const lastHeader = lastData.blocks.find(
            (block: any) => block.type === "header"
          );
          if (lastHeader) {
            headerBlocks = [lastHeader];
          } else {
            headerBlocks = [
              {
                type: "header",
                data: { text: "Judul Bab", level: 1 },
              },
            ];
          }
        } catch (e) {
          console.warn("Gagal mem-parsing lastSavedData:", e);
          headerBlocks = [
            {
              type: "header",
              data: { text: "Judul Bab", level: 1 },
            },
          ];
        }
      }

      const filteredBlocks =
        headerBlocks.length > 0
          ? [headerBlocks[0], ...otherBlocks]
          : otherBlocks;
      const filteredData = { ...data, blocks: filteredBlocks };
      const newData = JSON.stringify(filteredData);
      const parsedLastData = lastSavedData.current
        ? JSON.parse(lastSavedData.current)
        : null;

      // console.log(
      //   "BLOCKS DETAIL",
      //   JSON.stringify(filteredData.blocks, null, 2)
      // );

      if (
        parsedLastData &&
        !isSignificantChange(parsedLastData, filteredData)
      ) {
        toast.info("Your chapter has been newly, cannot be saved");
        setLoading(false);
        return;
      }

      try {
        const { word_count, paragraph_count } =
          calculateDocumentStats(filteredData);
        const chapterResponse = await updateChapterNovelAction(
          typeof novelId === "string" ? Number(novelId) : novelId,
          typeof chapterId === "string" ? Number(chapterId) : chapterId,
          {
            content: newData,
            word_count,
            paragraph_count,
          },
          session!
        );

        if (
          chapterResponse?.status !== "success" ||
          !chapterResponse.payload.data
        ) {
          throw new Error(
            chapterResponse?.payload.errors?.[0]?.message ||
              "Gagal memperbarui bab"
          );
        }

        lastSavedData.current = newData;
        unsavedData.current = null;
        // setFileData(newData);
        setChapters((prevChapters) =>
          prevChapters.map((ch) =>
            ch.id === Number(chapterId)
              ? {
                  ...ch,
                  content: newData,
                  word_count: word_count,
                  paragraph_count: paragraph_count,
                  updated_at: new Date().toISOString(),
                }
              : ch
          )
        );

        // toast.success("Chapter hass been saved");
      } catch (e: any) {
        console.error("Gagal menyimpan bab:", e?.message);
        toast.error(
          `Somthing went wrong, while saving a chapter: ${e.message || "Kesalahan tidak diketahui"}`
        );
      } finally {
        setLoading(false);
      }
    },
    [novelId, chapterId, setChapters, , setLoading]
  );

  const handleSaveWithUpdate = useCallback(
    async (data: any) => {
      await handleSave(data);
    },
    [handleSave]
  );

  useEffect(() => {
    if (unsavedData.current) {
      setFileData(unsavedData.current);
    } else if (chapter?.content && chapter.content !== lastSavedData.current) {
      setFileData(chapter.content);
      lastSavedData.current = chapter.content;
    }
  }, [chapter?.content]);

  useEffect(() => {
    setTriggerAction(async () => {
      if (latestEditorData.current) {
        await handleSave(latestEditorData.current);
      }
    });

    return () => {
      setTriggerAction(async () => {});
    };
  }, [handleSave, setTriggerAction]);

  // console.log("🚀 ~ chapterId:", chapterId);
  if (chapterId === "first" || !chapter || !chapter.content) {
    return (
      // <PlaceHolderEmpytList
      //   title="Have a great idea?"
      //   description="You can create a new chapter by clicking the button below"
      // />
      <EditorOverviewGuide />
    );
  }

  // if (!chapter || !chapter.content) {
  //   return (
  //     <PlaceHolderEmpytList
  //       title="Let's start by creating a new chapter"
  //       description="You can create a new chapter by clicking the button below"
  //       actionLabel="Create New Chapter"
  //     />
  //   );
  // }

  return (
    <EditorClient
      fileData={fileData}
      onSave={handleSaveWithUpdate}
      chapterId={chapterId}
      updateEditorData={updateEditorData}
    />
  );
}
