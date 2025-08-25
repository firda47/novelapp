"use client";

import { FormLabel } from "@/components/ui/form";
import { ChapterDetail } from "@/src/lib/dtos/novel-dto";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { useState, useCallback } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { Typography } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
export function SortableItem({
  id,
  children,
}: {
  id: number;
  children: React.ReactNode;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <div {...listeners} className="cursor-grab active:cursor-grabbing">
        {children}
      </div>
    </div>
  );
}

interface ChapterOrderProps {
  chapters: ChapterDetail[];
  onOrderChange: (newOrder: number[]) => void;
}

export function ChapterOrder({ chapters, onOrderChange }: ChapterOrderProps) {
  const [items, setItems] = useState<ChapterDetail[]>(chapters);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;

      if (over && active.id !== over.id) {
        setItems((items) => {
          const oldIndex = items.findIndex(
            (item) => item.chapter_id === active.id
          );
          const newIndex = items.findIndex(
            (item) => item.chapter_id === over.id
          );

          const newItems = arrayMove(items, oldIndex, newIndex);
          onOrderChange(newItems.map((item) => item.chapter_id));
          return newItems;
        });
      }
    },
    [onOrderChange]
  );

  return (
    <div className="space-y-4">
      <FormLabel>Chapter Order</FormLabel>
      <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
          modifiers={[restrictToVerticalAxis]}
        >
          {/* @ts-ignore */}
          <SortableContext items={items} strategy={verticalListSortingStrategy}>
            <div className="space-y-2">
              {items.map((chapter, index) => (
                <SortableItem key={chapter.chapter_id} id={chapter.chapter_id}>
                  <div className="flex items-center justify-between rounded border border-gray-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-800">
                    <div className="flex items-center gap-3">
                      {/* <GripVertical className="h-4 w-4 text-gray-400" /> */}
                      <Typography.Small>{index + 1}</Typography.Small>
                      <Typography.Paragraph className="mt-0">
                        {chapter.chapter_title}
                      </Typography.Paragraph>
                    </div>
                    <Badge
                      variant={chapter.is_published ? "default" : "destructive"}
                    >
                      {chapter.is_published ? "Published" : "Draft"}
                    </Badge>
                  </div>
                </SortableItem>
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>
      <Typography.Small>Drag and drop to reorder chapters</Typography.Small>
    </div>
  );
}
