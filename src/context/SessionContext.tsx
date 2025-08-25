// "use client";

"use client";
import { SessionProvider as NextAuthSessionProvider } from "next-auth/react";

import {
  useSession as useNextAuthSession,
  signIn,
  signOut,
  // update,
} from "next-auth/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Session } from "next-auth";
export default function SessionWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return <NextAuthSessionProvider>{children}</NextAuthSessionProvider>;
}
interface SessionContextValue {
  session: Session | null;
  status: "loading" | "authenticated" | "unauthenticated";
  updateSession: (newData: Partial<Session["user"]>) => Promise<void>;
  signOutUser: () => void;
}

const SessionContext = createContext<SessionContextValue | undefined>(
  undefined
);

export const SessionProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { data: nextAuthSession, status, update } = useNextAuthSession();

  const [session, setSession] = useState<Session | null>(null);

  // Sync with NextAuth session
  useEffect(() => {
    if (nextAuthSession) {
      setSession(nextAuthSession);
    }
  }, [nextAuthSession]);

  const updateSession = useCallback(
    async (newUserData: Partial<Session["user"]>) => {
      if (!session) return;

      const newSession: Session = {
        ...session,
        user: {
          ...session.user,
          ...newUserData,
        },
      };

      setSession(newSession);

      try {
        await update(newSession);
      } catch (error) {
        // console.error("Failed to update session in NextAuth:", error);
      } finally {
        // console.log("🚀 ~ newSession Finnalu retrieved:", session);
      }
    },
    [session]
  );

  const signOutUser = useCallback(() => {
    signOut();
    setSession(null);
  }, []);

  const memoedValue = useMemo<SessionContextValue>(
    () => ({
      session,
      status,
      updateSession,
      signOutUser,
    }),
    [session, status, updateSession, signOutUser]
  );

  return (
    <SessionContext.Provider value={memoedValue}>
      {children}
    </SessionContext.Provider>
  );
};

// Custom hook
export const useClientSession = (): SessionContextValue => {
  const context = useContext(SessionContext);
  if (context === undefined) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return context;
};
