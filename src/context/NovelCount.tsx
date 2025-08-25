"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface NovelCountContextType {
  novelCount: number;
  setNovelCount: (count: number) => void;
}

const NovelCountContext = createContext<NovelCountContextType | undefined>(
  undefined
);

export function NovelCountProvider({
  children,
  initialCount,
}: {
  children: ReactNode;
  initialCount: number;
}) {
  const [novelCount, setNovelCount] = useState(initialCount);

  return (
    <NovelCountContext.Provider value={{ novelCount, setNovelCount }}>
      {children}
    </NovelCountContext.Provider>
  );
}

export function useNovelCount() {
  const context = useContext(NovelCountContext);
  if (!context) {
    throw new Error(
      "useNovelCount harus digunakan di dalam NovelCountProvider"
    );
  }
  return context;
}
