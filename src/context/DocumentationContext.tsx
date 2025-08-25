"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  Dispatch,
} from "react";
import { toast } from "sonner";
import {
  DocumentationResponse,
  DocumentationRequest,
} from "../lib/dtos/doc-dto";
import {
  createDocumentation,
  updateDocumentation,
  deleteDocumentation,
} from "../lib/services/server/doc-service";
import { Session } from "next-auth";
import { nullToUndefined } from "../utils/converter";

// Context untuk Dokumentasi
interface DocumentationContextType {
  documents: DocumentationResponse[];
  session: Session;
  activeDoc: DocumentationResponse | null;
  setDocuments: (
    chapters:
      | DocumentationResponse[]
      | ((prev: DocumentationResponse[]) => DocumentationResponse[])
  ) => void;
  createDoc: (data: DocumentationRequest, token: string) => Promise<void>;
  updateDoc: (
    id: number,
    data: DocumentationRequest,
    token: string
  ) => Promise<void>;
  deleteDoc: (id: number, token: string) => Promise<void>;
  isLoading: boolean;
  // setActiveDoc: (doc: DocumentationResponse | null) => void;
  setActiveDoc: Dispatch<any>;
}

const DocumentationContext = createContext<
  DocumentationContextType | undefined
>(undefined);

export const useDocumentationContext = () => {
  const context = useContext(DocumentationContext);
  if (!context) {
    throw new Error(
      "useDocumentationContext must be used within a DocumentationProvider"
    );
  }
  return context;
};

export const DocumentationProvider: React.FC<{
  session: Session;
  children: React.ReactNode;
  initialDocuments: DocumentationResponse[];
}> = ({ children, initialDocuments, session }) => {
  const [documents, setDocuments] =
    useState<DocumentationResponse[]>(initialDocuments);
  const [activeDocState, setActiveDoc] = useState<DocumentationResponse | null>(
    null
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const createDoc = useCallback(
    async (data: DocumentationRequest, token: string) => {
      setIsLoading(true);
      try {
        const res = await createDocumentation(data, token);
        if (res.status === "success") {
          setDocuments((prev) => {
            if (data.parent_documentation_id) {
              return prev.map((doc) => {
                if (doc.documentation_id === data.parent_documentation_id) {
                  return {
                    ...doc,
                    children: [...doc.children, res.payload.data],
                  };
                }
                return doc;
              });
            }

            return [...prev, res.payload.data];
          });
          toast.success("Documentation created successfully.");
        } else {
          toast.error(res.message || "Failed to create documentation.");
        }
      } catch (error) {
        toast.error("Something went wrong, while created Docs ");
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const updateDoc = useCallback(
    async (id: number, data: DocumentationRequest, token: string) => {
      setIsLoading(true);
      try {
        const res = await updateDocumentation(id, nullToUndefined(data), token);
        if (res.status === "success") {
          setDocuments((prev) =>
            prev.map((doc) => {
              // Cek apakah ini dokumen utama yang harus diupdate
              if (doc.documentation_id === id) {
                return { ...doc, ...data };
              }

              // Cek apakah dokumen ini memiliki children
              if (doc.children && Array.isArray(doc.children)) {
                const updatedChildren = doc.children.map(
                  (child: DocumentationResponse) => {
                    if (child.documentation_id === id) {
                      return { ...child, ...data };
                    }
                    return child;
                  }
                );

                return { ...doc, children: updatedChildren };
              }

              return doc;
            })
          );
          toast.success("Dokumentasi berhasil diperbarui.");
        } else {
          toast.error(res.message || "Gagal memperbarui dokumentasi.");
        }
      } catch (error) {
        toast.error("Terjadi kesalahan saat memperbarui dokumentasi.");
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const deleteDoc = useCallback(async (id: number, token: string) => {
    setIsLoading(true);
    try {
      const res = await deleteDocumentation(id, token);
      if (res.status === "success") {
        setDocuments((prev) =>
          prev
            .map((doc) => {
              // Jika dokumen utama adalah target penghapusan
              if (doc.documentation_id === id) return null;

              // Periksa dan filter children
              if (doc.children && Array.isArray(doc.children)) {
                const filteredChildren = doc.children.filter(
                  (child: DocumentationResponse) =>
                    child.documentation_id !== id
                );

                return {
                  ...doc,
                  children: filteredChildren,
                };
              }

              return doc;
            })
            .filter(Boolean)
        );

        toast.success("Dokumentasi berhasil dihapus.");
      } else {
        toast.error(res.message || "Gagal menghapus dokumentasi.");
      }
    } catch (error) {
      toast.error("Terjadi kesalahan saat menghapus dokumentasi.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const activeDoc = useMemo(() => activeDocState, [activeDocState]);
  const value = useMemo(
    () => ({
      documents,
      setDocuments,
      createDoc,
      updateDoc,
      deleteDoc,
      isLoading,
      activeDoc,
      session,
      setActiveDoc,
    }),
    [
      documents,
      activeDoc,
      setActiveDoc,
      createDoc,
      updateDoc,
      deleteDoc,
      session,
      isLoading,
    ]
  );

  return (
    <DocumentationContext.Provider value={value}>
      {children}
    </DocumentationContext.Provider>
  );
};
