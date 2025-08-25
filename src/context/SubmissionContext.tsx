"use client";
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useMemo,
  useCallback,
} from "react";
import { SubmissionHistoryResponse } from "../lib/dtos/novel-dto";

// Context to provide the value (getter) of the submission list
const SubmissionHistoryContext = createContext<
  SubmissionHistoryResponse[] | undefined
>(undefined);

// Context to provide the setter function for the submission list
type SetSubmissionHistoryType = React.Dispatch<
  React.SetStateAction<SubmissionHistoryResponse[]>
>;
const SetSubmissionHistoryContext = createContext<
  SetSubmissionHistoryType | undefined
>(undefined);

interface SubmissionHistoryProviderProps {
  children: ReactNode;
}

/**
 * Provider component that wraps children with submission history getter and setter contexts.
 */
export const SubmissionHistoryProvider: React.FC<
  SubmissionHistoryProviderProps
> = ({ children }) => {
  const [submissionHistory, setSubmissionHistory] = useState<
    SubmissionHistoryResponse[]
  >([]);

  // Memoize submission history to avoid unnecessary rerenders of consumers
  const memoizedSubmissionHistory = useMemo(
    () => submissionHistory,
    [submissionHistory]
  );

  // Memoize setter to keep reference stable
  const memoizedSetSubmissionHistory = useCallback(setSubmissionHistory, []);

  return (
    <SubmissionHistoryContext.Provider value={memoizedSubmissionHistory}>
      <SetSubmissionHistoryContext.Provider
        value={memoizedSetSubmissionHistory}
      >
        {children}
      </SetSubmissionHistoryContext.Provider>
    </SubmissionHistoryContext.Provider>
  );
};

/**
 * Hook to access the submission history list (getter).
 * Throws error if used outside the SubmissionHistoryProvider.
 */
export const useSubmissionHistory = (): SubmissionHistoryResponse[] => {
  const context = useContext(SubmissionHistoryContext);
  if (context === undefined) {
    throw new Error(
      "useSubmissionHistory must be used within a SubmissionHistoryProvider"
    );
  }
  return context;
};

/**
 * Hook to access the setter function to update the submission history list.
 * Throws error if used outside the SubmissionHistoryProvider.
 */
export const useSetSubmissionHistory = (): SetSubmissionHistoryType => {
  const context = useContext(SetSubmissionHistoryContext);
  if (context === undefined) {
    throw new Error(
      "useSetSubmissionHistory must be used within a SubmissionHistoryProvider"
    );
  }
  return context;
};
