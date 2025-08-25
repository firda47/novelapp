"use client";
import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  Dispatch,
  SetStateAction,
} from "react";
import { toast } from "sonner";
import { DocumentationCategoryResponse } from "../lib/dtos/doc-dto";
import { createCategory } from "../lib/services/server/doc-service";

// Context untuk Kategori
interface DocumentationCategoryContextType {
  categories: DocumentationCategoryResponse[];
  setCategories: Dispatch<
    SetStateAction<
      {
        name: string;
        slug: string;
        category_id: number;
        created_at: string;
        updated_at: string;
      }[]
    >
  >;
  createCategorys: (
    data: { name: string; slug: string },
    token: string
  ) => Promise<void>;
}

const DocumentationCategoryContext = createContext<
  DocumentationCategoryContextType | undefined
>(undefined);

export const useDocumentationCategoryContext = () => {
  const context = useContext(DocumentationCategoryContext);
  if (!context) {
    throw new Error(
      "useDocumentationCategoryContext must be used within a DocumentationCategoryProvider"
    );
  }
  return context;
};

export const DocumentationCategoryProvider: React.FC<{
  children: React.ReactNode;
  initialCategories: DocumentationCategoryResponse[];
}> = ({ children, initialCategories }) => {
  const [categories, setCategories] =
    useState<DocumentationCategoryResponse[]>(initialCategories);

  const createCategorys = useCallback(
    async (data: { name: string; slug: string }, token: string) => {
      try {
        const res = await createCategory(data, token);
        if (res.status === "success") {
          setCategories((prev) => [
            ...prev,
            res.payload.data as DocumentationCategoryResponse,
          ]);
          toast.success("Category created successfully.");
        } else {
          toast.error(res.message || "Failed to create category.");
        }
      } catch (error) {
        toast.error("Whoops something went wrong.");
      }
    },
    []
  );

  const value = useMemo(
    () => ({
      categories,
      setCategories,
      createCategorys,
    }),
    [categories, createCategorys]
  );

  return (
    <DocumentationCategoryContext.Provider value={value}>
      {children}
    </DocumentationCategoryContext.Provider>
  );
};
