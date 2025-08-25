"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from "react";
import { toast } from "sonner";
import { ChapterWorkSpaceResponse } from "../lib/dtos/novel-dto";
import { calculateDocumentStats } from "../utils/calculateDocumentStats";
import { Session } from "next-auth";
import {
  createChapterNovelAction,
  deleteChapterNovelAction,
  updateChapterNovelAction,
} from "../lib/action/novel-action";

interface ChapterContextType {
  handleChapterSubmit: (
    e: React.FormEvent,
    isEdit: boolean,
    novelId: number,
    chapterTitle: string,
    editingChapter?: ChapterWorkSpaceResponse,
    voidCallback?: () => void
  ) => Promise<void>;
  handleDeleteChapter: (novelId: number, chapterId: number) => Promise<void>;
}

interface ChapterProviderProps {
  children: React.ReactNode;
  initialChapters: ChapterWorkSpaceResponse[];
  novelId: number;
  session: Session;
}

type ChapterSetterContextType = {
  setChapters: (
    chapters:
      | ChapterWorkSpaceResponse[]
      | ((prev: ChapterWorkSpaceResponse[]) => ChapterWorkSpaceResponse[])
  ) => void;
  setActiveChapter: (chapter: ChapterWorkSpaceResponse) => void;
};

type ChapterGetterContextType = {
  chapters: ChapterWorkSpaceResponse[];
  activeChapter: ChapterWorkSpaceResponse | undefined;
  session: Session;
};

const ChapterContext = createContext<ChapterContextType | undefined>(undefined);
const ChapterSetterContext = createContext<
  ChapterSetterContextType | undefined
>(undefined);
const ChapterGetterContext = createContext<
  ChapterGetterContextType | undefined
>(undefined);
const createNewChapterDocument = (chapterTitle: string) => {
  return {
    time: new Date().getTime(),
    blocks: [
      { type: "header", data: { text: chapterTitle, level: 1 } },
      { type: "paragraph", data: { text: "Get Started here!" } },
    ],
    version: "2.28.0",
  };
};
const updateChapterTitleInDocument = (
  documentData: string,
  chapterTitle: string
) => {
  try {
    const parsed = JSON.parse(documentData);
    const headerBlock = parsed.blocks.find(
      (block: any) => block.type === "header"
    );

    if (headerBlock) {
      headerBlock.data.text = chapterTitle;
    } else {
      parsed.blocks.unshift({
        type: "header",
        data: { text: chapterTitle, level: 1 },
      });
    }

    return parsed;
  } catch (err) {
    console.error("Failed to parse document:", err);
    return toast.error("Failed to process chapter data");
  }
};
export const ChapterProvider: React.FC<ChapterProviderProps> = ({
  children,
  initialChapters,
  novelId,
  session,
}) => {
  const [chapters, setChaptersState] =
    useState<ChapterWorkSpaceResponse[]>(initialChapters);
  const [activeChapter, setActiveChapterState] =
    useState<ChapterWorkSpaceResponse>();

  const handleChapterSubmit = useCallback(
    async (
      e: React.FormEvent,
      isEdit: boolean,
      novelId: number,
      chapterTitle: string,
      editingChapter?: ChapterWorkSpaceResponse,
      voidCallback?: () => void
    ) => {
      e.preventDefault();

      if (!session?.accessToken) {
        toast.error("Please sign in to continue");
        return;
      }

      if (!chapterTitle) {
        toast.error(
          isEdit ? "Chapter title is invalid" : "Chapter title is required"
        );
        return;
      }

      try {
        if (isEdit && editingChapter?.id) {
          await handleEditChapter(novelId, chapterTitle, editingChapter);
        } else {
          await handleAddChapter(novelId, chapterTitle);
        }
        voidCallback?.();
      } catch (e: any) {
        console.error(`Failed to ${isEdit ? "update" : "add"} chapter:`, e);
        toast.error(
          `Failed to ${isEdit ? "update" : "add"} chapter: ${e.message || "Unknown error"}`
        );
      }
    },
    [session]
  );

  const handleAddChapter = useCallback(
    async (novelId: number, chapterTitle: string) => {
      if (!session?.accessToken) {
        toast.error("Unauthorized");
        return;
      }

      const content = createNewChapterDocument(chapterTitle);
      const { word_count, paragraph_count } = calculateDocumentStats(content);
      // console.log("INI DATA DARI CONTENT unutk request di create", content);
      // const response = await createChapter(
      //   Number(novelId),
      //   {
      //     content: JSON.stringify(content),
      //     word_count,
      //     paragraph_count,
      //   },
      //   session.accessToken
      // );
      const response = await createChapterNovelAction(
        Number(novelId),
        {
          content: JSON.stringify(content),
          word_count,
          paragraph_count,
        },
        session
      );

      if (response.status === "success" && response.payload.data) {
        const newChapter: ChapterWorkSpaceResponse = {
          id: response.payload.data.chapter_id,
          title: chapterTitle,
          content: JSON.stringify(content),
          word_count,
          paragraph_count,
          created_at: response.payload.data.created_at,
          updated_at: response.payload.data.updated_at,
          path: `/work-space/novel/${novelId}/chapter/${response.payload.data.chapter_id}/edit`,
          is_published: false,
        };

        setChaptersState((prev) => [...prev, newChapter]);
        toast.success("Chapter successfully added");
        // router.push(newChapter.path);
      } else {
        toast.error(
          response?.payload.errors?.[0]?.message || "Failed to create chapter"
        );
        return;
      }
    },
    [session, createNewChapterDocument]
  );

  const handleEditChapter = useCallback(
    async (
      novelId: number,
      chapterTitle: string,
      editingChapter: ChapterWorkSpaceResponse
    ) => {
      if (!session?.accessToken) {
        toast.error("Unauthorized");
        return;
      }

      const updatedContent = updateChapterTitleInDocument(
        editingChapter.content,
        chapterTitle
      );
      // console.log("🚀 ~ updatedContent:", updatedContent);

      const { word_count, paragraph_count } =
        calculateDocumentStats(updatedContent);

      const response = await updateChapterNovelAction(
        novelId,
        Number(editingChapter.id),
        {
          content: JSON.stringify(updatedContent),
          word_count,
          paragraph_count,
        },
        session
      );

      if (response?.status === "success" && response.payload.data) {
        const updatedChapter: ChapterWorkSpaceResponse = {
          ...editingChapter,
          title: chapterTitle,
          content: JSON.stringify(updatedContent),
          word_count,
          paragraph_count,
          updated_at: response.payload.data.updated_at,
          path: `/work-space/novel/${novelId}/chapter/${editingChapter.id}/edit`,
        };

        setChaptersState((prev) =>
          prev.map((chapter) =>
            chapter.id === editingChapter.id ? updatedChapter : chapter
          )
        );
        toast.success("Chapter title successfully updated");
      } else {
        toast.error(
          response?.payload.errors?.[0]?.message || "Failed to update chapter"
        );
        return;
      }
    },
    [session, updateChapterTitleInDocument]
  );

  const handleDeleteChapter = useCallback(
    async (novelId: number, chapterId: number) => {
      if (!session?.accessToken) {
        toast.error("Please sign in to continue");

        return;
      }

      try {
        const response = await deleteChapterNovelAction(
          novelId,
          chapterId,
          session
        );

        // console.log("RESPONSE DARI KEGAGALAN", response);
        if (response?.status === "success") {
          setChaptersState((prev) =>
            prev.filter((chapter) => chapter.id !== chapterId)
          );
          toast.success("Chapter successfully deleted");
        } else {
          toast.error(
            response?.payload.errors?.[0]?.message || "Failed to delete chapter"
          );
          return;
        }
      } catch (e: any) {
        console.error("Failed to delete chapter:", e);
        toast.error(e.message || "Failed to delete chapter");
      }
    },
    [session, chapters]
  );

  const contextValue = useMemo(
    () => ({
      handleDeleteChapter,
      handleChapterSubmit,
    }),
    [handleDeleteChapter, handleChapterSubmit]
  );

  const setChapters = useCallback(
    (
      newChapters:
        | ChapterWorkSpaceResponse[]
        | ((prev: ChapterWorkSpaceResponse[]) => ChapterWorkSpaceResponse[])
    ) => {
      setChaptersState(newChapters);
    },
    []
  );

  const setActiveChapter = useCallback(
    (newChapter: ChapterWorkSpaceResponse) => {
      setActiveChapterState(newChapter);
    },
    []
  );

  const setterValue = useMemo(
    () => ({
      setChapters,
      setActiveChapter,
    }),
    [setChapters, setActiveChapter]
  );

  const getterValue = useMemo(
    () => ({
      chapters,
      activeChapter,
      session,
    }),
    [chapters, activeChapter, session]
  );

  return (
    <ChapterContext.Provider value={contextValue}>
      <ChapterGetterContext.Provider value={getterValue}>
        <ChapterSetterContext.Provider value={setterValue}>
          {children}
        </ChapterSetterContext.Provider>
      </ChapterGetterContext.Provider>
    </ChapterContext.Provider>
  );
};

export const useChapterContext = () => {
  const context = useContext(ChapterContext);
  if (!context) {
    throw new Error("useChapterContext must be used within a ChapterProvider");
  }
  return context;
};

export const useChapterGetter = () => {
  const context = useContext(ChapterGetterContext);
  if (!context) {
    throw new Error("useChapterGetter must be used within a ChapterProvider");
  }
  return context;
};

export const useChapterSetter = () => {
  const context = useContext(ChapterSetterContext);
  if (!context) {
    throw new Error("useChapterSetter must be used within a ChapterProvider");
  }
  return context;
};
