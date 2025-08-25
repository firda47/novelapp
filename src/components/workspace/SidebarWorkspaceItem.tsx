import { ChapterWorkSpaceResponse } from "@/src/lib/dtos/novel-dto";
import {
  ChevronRight,
  Clock,
  Edit,
  FileText,
  Mouse,
  Text,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { memo, useCallback, useState } from "react";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { Separator } from "@/components/ui/separator";
import { Col } from "../atoms/Col";
const TimeAgoCell = dynamic(
  () => import("@/src/components/atoms/TimeAgoCell"),
  {
    ssr: false,
  }
);
interface SidebarWorkspaceItemProps {
  chapter: ChapterWorkSpaceResponse;
  isActive: boolean;
  isExpanded: boolean;
  isHovered: boolean;
  isMobileOpen: boolean;
  onEdit: (chapter: ChapterWorkSpaceResponse) => void;
  onDelete: (chapter: ChapterWorkSpaceResponse) => void;
  onNavigate: (chapter: ChapterWorkSpaceResponse) => void;
}
const SidebarWorkspaceItem: React.FC<SidebarWorkspaceItemProps> = memo(
  ({
    chapter,
    isActive,
    isExpanded,
    isHovered,
    isMobileOpen,
    onEdit,
    onDelete,
    onNavigate,
  }) => {
    const [isHovering, setIsHovering] = useState(false);
    const redirectPath = chapter.path.endsWith("/edit")
      ? chapter.path
      : chapter.path + "/edit";
    const showFullContent = isExpanded || isHovered || isMobileOpen;

    const handleEdit = useCallback(
      (e: React.MouseEvent) => {
        e.preventDefault();
        onEdit(chapter);
      },
      [chapter, onEdit]
    );

    const handleDelete = useCallback(
      (e: React.MouseEvent) => {
        e.preventDefault();
        onDelete(chapter);
      },
      [chapter, onDelete]
    );

    const handleNavigate = useCallback(
      (e: React.MouseEvent) => {
        // e.preventDefault();
        onNavigate(chapter);
      },
      [chapter, onNavigate]
    );

    return (
      <ContextMenu>
        <HoverCard openDelay={200} closeDelay={100}>
          <motion.li
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "group flex items-center justify-between rounded-lg transition-colors",
              isActive
                ? "bg-blue-50 dark:bg-blue-900/20"
                : "hover:bg-gray-50 dark:hover:bg-gray-700/50"
            )}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <ContextMenuTrigger asChild>
              <HoverCardTrigger asChild>
                <Link
                  onClick={handleNavigate}
                  href={isActive ? "#" : redirectPath}
                  className="flex flex-1 items-center gap-3 p-3"
                >
                  {showFullContent && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex-1 overflow-hidden"
                    >
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-medium text-gray-900 dark:text-gray-100">
                          {chapter.title}
                        </p>
                        {isActive && (
                          <ChevronRight className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                        )}
                      </div>

                      <div className="flex items-center gap-3 mt-1">
                        <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                          <FileText className="h-3 w-3" />
                          <span>{chapter.word_count} words</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                          <Text className="h-3 w-3" />
                          <span>{chapter.paragraph_count} paragraphs</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </Link>
              </HoverCardTrigger>
            </ContextMenuTrigger>

            <HoverCardContent
              side="right"
              align="start"
              className="w-64 p-3 space-y-2"
            >
              <div className="flex flex-row items-center gap-2">
                <h4 className="text-sm font-semibold">{chapter.title}</h4>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <FileText className="h-3 w-3" />
                  <span>{chapter.word_count} words</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Text className="h-3 w-3" />
                  <span>{chapter.paragraph_count} paragraphs</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground col-span-2">
                  <Clock className="h-3 w-3" />
                  <span>
                    Last updated: <TimeAgoCell date={chapter.updated_at} />
                  </span>
                </div>
                <Col className="flex items-center gap-1 text-muted-foreground col-span-2">
                  <Separator className="my-2" />
                  <div className="w-full px-2 py-1.5 text-xs text-muted-foreground">
                    <div className="w-full flex items-center gap-2">
                      <Mouse className="h-3 w-3" />
                      Right-click for more options
                    </div>
                  </div>
                </Col>
              </div>
            </HoverCardContent>
          </motion.li>
        </HoverCard>

        <ContextMenuContent className="w-48">
          <ContextMenuItem onClick={handleEdit}>
            <Edit className="mr-2 h-4 w-4" />
            Edit Chapter
          </ContextMenuItem>
          <ContextMenuItem
            onClick={handleDelete}
            className="text-red-600 focus:text-red-600 dark:text-red-400 dark:focus:text-red-400"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete Chapter
          </ContextMenuItem>
          <ContextMenuSeparator />
          <div className="px-2 py-1.5 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="h-3 w-3" />
              Last updated: <TimeAgoCell date={chapter.updated_at} />
            </div>
          </div>
        </ContextMenuContent>
      </ContextMenu>
    );
  }
);

SidebarWorkspaceItem.displayName = "SidebarWorkspaceItem";

export default SidebarWorkspaceItem;
