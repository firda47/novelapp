"use client";
import { usePathname } from "next/navigation";
import { useSidebar } from "../context/SidebarContext";
import { memo, useCallback, useMemo, useState } from "react";
import WorkSpaceWidget from "./WorkSpaceWidget";
import { Modal } from "../components/ui/modal";
import Label from "../components/form/Label";
import Input from "../components/form/input/InputField";
import { useModal } from "../hooks/useModal";
import Button from "../components/ui/button/Button";
import LoadingIndicator from "../components/ui/loading/LoadingIndicator";
import EmptyComponent from "../components/views/projects/EmptyComponent";
import {
  useChapterContext,
  useChapterGetter,
  useChapterSetter,
} from "../context/ChapterContext";
import { ChapterWorkSpaceResponse } from "../lib/dtos/novel-dto";
import SidebarWorkspaceItem from "../components/workspace/SidebarWorkspaceItem";
import { SidebarLayout } from "./ParentLayout";
import LogoAvatar from "../components/atoms/LogoAvatar";

// interface Chapter {
//   id: string;
//   name: string;
//   path: string;
// }

// interface WorkSpaceSidebarProps {
//   novelId: string;
//   chapters: Chapter[];
// }

// TODO: BATAS ATA
interface WorkSpaceSidebarProps {
  novelId: number;
}

// Validasi input judul chapter
const validateChapterTitle = (title: string) => {
  if (title.length > 170) {
    return {
      isValid: false,
      errorMessage: "Title must be a maximum of 170 characters",
    };
  }
  if (/[+*&]/.test(title)) {
    return {
      isValid: false,
      errorMessage: "Cannot contain characters +, *, or &",
    };
  }
  const allowedPattern = /^[\p{L}\p{N}\s.,!?'"()-]*$/u;
  if (!allowedPattern.test(title)) {
    return {
      isValid: false,
      errorMessage:
        "Only letters, numbers, spaces, and light punctuation are allowed",
    };
  }
  return { isValid: true, errorMessage: "" };
};

// Komponen untuk item chapter

// Komponen untuk form modal
const ChapterForm: React.FC<{
  isEdit: boolean;
  title: string;
  onTitleChange: (title: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  isLoading: boolean;
  isValid: boolean;
  errorMessage: string;
}> = ({
  isEdit,
  title,
  onTitleChange,
  onSubmit,
  onCancel,
  isLoading,
  isValid,
  errorMessage,
}) => (
  <form onSubmit={onSubmit} className="flex flex-col gap-4 p-4">
    <div>
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
        {isEdit ? "Edit Chapter" : "Create new Chapter"}
      </h2>
      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        {isEdit ? "Edit Chapter Title" : "add new Chapter For your novel"}
      </p>
    </div>
    <div>
      <Label>Chapter Title</Label>
      <Input
        type="text"
        // value={title}
        onChange={(e) => onTitleChange(e.target.value)}
        placeholder={isEdit ? "Add new Title" : "Input Chapter Title"}
        hint={errorMessage}
        error={!isValid}
        className="mt-1"
      />
    </div>
    <div className="flex justify-end gap-2">
      <Button
        type="button"
        variant="outline"
        onClick={onCancel}
        disabled={isLoading}
      >
        Batal
      </Button>
      <Button type="submit" isLoading={isLoading}>
        {isEdit ? "Save" : "Create"}
      </Button>
    </div>
  </form>
);
const WorkSpaceDynamicSidebar: React.FC<WorkSpaceSidebarProps> = memo(
  ({ novelId }) => {
    const { chapters } = useChapterGetter();
    const { setActiveChapter } = useChapterSetter();
    const { handleChapterSubmit, handleDeleteChapter } = useChapterContext();
    const { openModal, closeModal, isOpen } = useModal();
    const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
    const pathname = usePathname();
    // State management
    const [formState, setFormState] = useState<{
      isLoading: boolean;
      chapterTitle: string;
      editingChapter: ChapterWorkSpaceResponse | null;
      chapterToDelete: ChapterWorkSpaceResponse | null;
    }>({
      isLoading: false,
      chapterTitle: "",
      editingChapter: null,
      chapterToDelete: null,
    });

    const { isLoading, chapterTitle, editingChapter, chapterToDelete } =
      formState;
    const isEditModalOpen = !!editingChapter;

    // Validasi judul chapter
    const { isValid, errorMessage } = useMemo(
      () => validateChapterTitle(chapterTitle),
      [chapterTitle]
    );

    // Handler untuk form submission
    const handleFormSubmit = useCallback(
      async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isValid) return;

        setFormState((prev) => ({ ...prev, isLoading: true }));
        try {
          await handleChapterSubmit(
            e,
            isEditModalOpen,
            novelId,
            chapterTitle,
            editingChapter ?? undefined,
            () => {
              setFormState((prev) => ({
                ...prev,
                isLoading: false,
                chapterTitle: isEditModalOpen ? prev.chapterTitle : "",
                editingChapter: null,
              }));
              closeModal();
            }
          );
        } catch (err) {
        } finally {
          setFormState((prev) => ({ ...prev, isLoading: false }));
        }
      },
      [
        isValid,
        isEditModalOpen,
        novelId,
        chapterTitle,
        editingChapter,
        handleChapterSubmit,
        closeModal,
      ]
    );

    // Handler untuk membuka modal edit
    const openEditModal = useCallback((chapter: ChapterWorkSpaceResponse) => {
      setFormState((prev) => ({
        ...prev,
        editingChapter: chapter,
        chapterTitle: chapter.title,
      }));
    }, []);

    const closeFormModal = useCallback(() => {
      setFormState((prev) => ({
        ...prev,
        editingChapter: null,
        chapterTitle: "",
      }));
      closeModal();
    }, [closeModal]);

    // Handler untuk menghapus chapter
    const handleDelete = useCallback((chapter: ChapterWorkSpaceResponse) => {
      setFormState((prev) => ({ ...prev, chapterToDelete: chapter }));
    }, []);

    const confirmDelete = useCallback(() => {
      if (chapterToDelete) {
        handleDeleteChapter(novelId, chapterToDelete.id);
        setFormState((prev) => ({ ...prev, chapterToDelete: null }));
      }
    }, [chapterToDelete, handleDeleteChapter, novelId]);

    // Cek apakah link aktif
    const isActive = useCallback(
      (path: string) => path === pathname,
      [pathname]
    );

    // Render daftar chapter
    const renderChapters = useCallback(
      () => (
        <ul className="flex flex-col gap-2">
          {chapters.map((chapter, index) => (
            <SidebarWorkspaceItem
              onNavigate={setActiveChapter}
              key={chapter.id + chapter.title + index}
              chapter={chapter}
              isActive={isActive(chapter.path)}
              isExpanded={isExpanded}
              isHovered={isHovered}
              isMobileOpen={isMobileOpen}
              onEdit={openEditModal}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      ),
      [
        chapters,
        isActive,
        isExpanded,
        isHovered,
        isMobileOpen,
        openEditModal,
        handleDelete,
      ]
    );

    return (
      <>
        <SidebarLayout
          isExpanded={isExpanded}
          isMobileOpen={isMobileOpen}
          isHovered={isHovered}
          setIsHovered={setIsHovered}
          sidebarID="main"
        >
          <div className="flex flex-col overflow-y-auto no-scrollbar">
            <nav className="mb-6 mt-8">
              {isExpanded || isHovered || isMobileOpen ? (
                <WorkSpaceWidget onPressed={openModal} />
              ) : (
                <div className="my-8 flex flex-col items-center">
                  {/* <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800">
                    <ProjectorIcon className="h-6 w-6 text-gray-800 dark:text-white/90" />
                  </div> */}

                  <LogoAvatar />
                  <span className="mt-2 text-sm font-semibold text-gray-800 dark:text-white/90">
                    {chapters.length}
                  </span>
                </div>
              )}

              {isLoading ? (
                <div className="flex items-center justify-center">
                  <LoadingIndicator />
                </div>
              ) : chapters.length === 0 ? (
                <EmptyComponent
                  title="Start writing the first chapter"
                  subTitle="Click to create a new chapter"
                  // onPressed={openModal}
                />
              ) : (
                <div className="relative">{renderChapters()}</div>
              )}
            </nav>
          </div>
        </SidebarLayout>
        <Modal
          isOpen={isOpen || isEditModalOpen}
          onClose={isEditModalOpen ? closeFormModal : closeModal}
          className="max-w-[700px] p-6 lg:p-10"
        >
          <ChapterForm
            isEdit={isEditModalOpen}
            title={chapterTitle}
            onTitleChange={(title) =>
              setFormState((prev) => ({ ...prev, chapterTitle: title }))
            }
            onSubmit={handleFormSubmit}
            onCancel={isEditModalOpen ? closeFormModal : closeModal}
            isLoading={isLoading}
            isValid={isValid}
            errorMessage={errorMessage}
          />
        </Modal>

        <DeleteConfirmationModal
          isOpen={!!chapterToDelete}
          onClose={() =>
            setFormState((prev) => ({ ...prev, chapterToDelete: null }))
          }
          onConfirm={confirmDelete}
          chapterName={chapterToDelete?.title || ""}
        />
      </>
    );
  }
);

export default WorkSpaceDynamicSidebar;
interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  chapterName: string;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  chapterName,
}) => {
  const [confirmationText, setConfirmationText] = useState("");
  const rulesConfirmationText = "yes delete my chapter";
  const isConfirmed = confirmationText === rulesConfirmationText;
  // console.log(isConfirmed, rulesConfirmationText);
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className="max-w-[700px] p-6 lg:p-10"
    >
      <div className="p-6">
        <h3 className="text-lg font-medium leading-6 text-gray-900 dark:text-white">
          Delete Chapter?
        </h3>
        <div className="mt-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Are you sure you want to delete the chapter{" "}
            <strong>{chapterName}</strong>? Deleted chapters cannot be
            recovered.
          </p>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Type <strong>"yes delete my chapter"</strong> to proceed:
          </p>

          <Input
            type="text"
            // value={confirmationText}
            onChange={(e) => setConfirmationText(e.target.value)}
            className="mt-2"
            placeholder="yes delete"
          />
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button variant="outline" onClick={onConfirm} disabled={!isConfirmed}>
            Delete
          </Button>
        </div>
      </div>
    </Modal>
  );
};
