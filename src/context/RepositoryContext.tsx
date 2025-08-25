"use client";

import React, {
  createContext,
  useContext,
  useMemo,
  useCallback,
  useState,
} from "react";
import { NovelDetailResponse } from "../lib/dtos/novel-dto";

interface RepositoryContextType {
  repositorys: NovelDetailResponse[];
  setRepositorys: React.Dispatch<React.SetStateAction<NovelDetailResponse[]>>;
  addRepository: (Repository: NovelDetailResponse) => void;
  clearRepositorys: () => void;
  removeRepository: (id: number) => void;
}

const RepositoryContext = createContext<RepositoryContextType | undefined>(
  undefined
);

export const RepositoryProvider: React.FC<{
  children: React.ReactNode;
  initialRepositorys: NovelDetailResponse[];
}> = ({ children, initialRepositorys }) => {
  const [repositorys, setRepositorys] =
    useState<NovelDetailResponse[]>(initialRepositorys);

  // Fungsi untuk menambahkan Repository baru
  const addRepository = useCallback((repository: NovelDetailResponse) => {
    setRepositorys((prev) => {
      // Cek duplikasi berdasarkan Repository_id
      if (prev.some((n) => n.novel_id === repository.novel_id)) {
        console.warn(
          `Repository with ID ${repository.novel_id} already exists`
        );
        return prev;
      }
      // console.log("🚀 ~ addRepository ~ repository:", repository);

      return [repository, ...prev]; // Tambahkan Repository baru di awal array
    });
  }, []);
  const removeRepository = useCallback((repositoryId: number) => {
    setRepositorys((prev) => prev.filter((n) => n.novel_id !== repositoryId));
  }, []);
  const clearRepositorys = useCallback(() => {
    setRepositorys([]);
  }, []);

  // Optimalkan nilai context dengan useMemo
  const value = useMemo(
    () => ({
      repositorys,
      setRepositorys,
      addRepository,
      clearRepositorys,
      removeRepository,
    }),
    [repositorys, addRepository, clearRepositorys, removeRepository]
  );

  return (
    <RepositoryContext.Provider value={value}>
      {children}
    </RepositoryContext.Provider>
  );
};

// Hook untuk mengakses context
export const useRepositorys = () => {
  const context = useContext(RepositoryContext);
  if (!context) {
    throw new Error("useRepositorys must be used within a RepositoryProvider");
  }
  return context;
};
