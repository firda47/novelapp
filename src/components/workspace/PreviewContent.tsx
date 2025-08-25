"use client";
import { useChapterGetter } from "@/src/context/ChapterContext";
import dynamic from "next/dynamic";
import { PlaceHolderEmpytList } from "../place-holder/EmptyNovels";
import EditorOverviewGuide from "../place-holder/WorkspaceOverview";

const PreviewWorkspace = dynamic(
  () => import("@/src/components/workspace/PreviewWorkspace"),
  { ssr: false }
);
const PreviewContent: React.FC<{ novelId: string; chapterId: string }> = ({
  chapterId,
}) => {
  const { chapters } = useChapterGetter();
  if (chapterId === "first") {
    // return (
    //   <PlaceHolderEmpytList
    //     title="do you have a good idea? "
    //     description="let's get started by creating a new chapter"
    //   />
    // );
    <EditorOverviewGuide />;
  }
  if (chapters.length === 0) {
    return (
      <PlaceHolderEmpytList title="let's get started by creating a new chapter" />
    );
  }

  return <PreviewWorkspace chapters={chapters} />;
};

export default PreviewContent;
