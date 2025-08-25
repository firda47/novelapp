"use client";
import { ChapterWorkSpaceResponse } from "@/src/lib/dtos/novel-dto";
import SingleHeader from "@/src/types/ReadonlyHeader";
import { timeAgo } from "@/src/utils/timeAgo";
import EditorJs from "@editorjs/editorjs";
import Paragraph from "@editorjs/paragraph";
import { memo, useEffect, useMemo, useRef } from "react";

type PreviewProps = {
  content: string;
};
interface PreviewWorkspaceProps {
  chapters: ChapterWorkSpaceResponse[];
}

const PreviewWorkspace: React.FC<PreviewWorkspaceProps> = memo(
  ({ chapters }) => {
    const editorRef = useRef<EditorJs | null>(null);
    const isMounted = useRef(false);

    const combinedData = useMemo(() => {
      const blocks: any[] = [];

      chapters.forEach((chapter, index) => {
        try {
          if (!chapter.content) {
            console.warn(
              `Chapter ${chapter.id} memiliki documents kosong atau null`
            );
            return;
          }

          const parsed = JSON.parse(chapter.content);
          if (!parsed.blocks || !Array.isArray(parsed.blocks)) {
            return;
          }

          // Validasi setiap block
          const validBlocks = parsed.blocks.filter(
            (block: any, blockIndex: number) => {
              if (!block || typeof block !== "object") {
                console.warn(
                  `Block pada index ${blockIndex} di chapter ${chapter.id} adalah null atau bukan objek`
                );
                return false;
              }
              if (!block.type || !block.data) {
                console.warn(
                  `Block pada index ${blockIndex} di chapter ${chapter.id} tidak memiliki type atau data`,
                  block
                );
                return false;
              }
              return true;
            }
          );

          blocks.push(...validBlocks);

          const updatedTime = parsed.time
            ? timeAgo(new Date(parsed.time))
            : null;

          const separatorText = `<mark class="cdx-marker">Chapter ${
            index + 1
          } ${chapter.title} End... </mark> `;
          blocks.push({
            type: "paragraph",
            data: {
              text: separatorText,
            },
          });
          if (updatedTime) {
            blocks.push({
              type: "paragraph",
              data: {
                text: `<i>Last updated at ${updatedTime}</i>`,
              },
            });
          }
        } catch (e) {
          console.error(`Gagal parsing dokumen chapter ${chapter.id}:`, e);
        }
      });

      return {
        time: Date.now(),
        blocks:
          blocks.length > 0
            ? blocks
            : [{ type: "paragraph", data: { text: "" } }],
        version: "2.28.0",
      };
    }, [chapters]);

    useEffect(() => {
      if (isMounted.current || !combinedData) return;

      editorRef.current = new EditorJs({
        holder: "preview-editor",
        readOnly: true,
        tools: {
          header: {
            // @ts-ignore
            class: SingleHeader,
            config: { placeholder: "Masukkan judul cerita" },
          },
          paragraph: {
            // @ts-ignore

            class: Paragraph,
          },
        },
        data: combinedData,
        onReady: () => {
          isMounted.current = true;
          // console.log("Preview editor siap");
        },
      });

      return () => {
        if (editorRef.current && isMounted.current) {
          editorRef.current.destroy();
          editorRef.current = null;
          isMounted.current = false;
        }
      };
    }, [combinedData]);

    return <div id="preview-editor" className="prose max-w-none" />;
  }
);

export default PreviewWorkspace;
