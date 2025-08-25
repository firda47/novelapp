"use client";
import { createContext, useContext, useState, ReactNode } from "react";

type IsClickedContextType = {
  isClicked: boolean;
  setIsClicked: (value: boolean) => void;
  toggleClicked: () => void;
};

const IsClickedContext = createContext<IsClickedContextType | undefined>(
  undefined
);

export const IsClickedProvider = ({ children }: { children: ReactNode }) => {
  const [isClicked, setIsClicked] = useState(false);

  const toggleClicked = () => setIsClicked((prev) => !prev);

  return (
    <IsClickedContext.Provider
      value={{ isClicked, setIsClicked, toggleClicked }}
    >
      {children}
    </IsClickedContext.Provider>
  );
};

export const useIsClicked = () => {
  const context = useContext(IsClickedContext);
  if (!context) {
    throw new Error("useIsClicked must be used within an IsClickedProvider");
  }
  return context;
};
