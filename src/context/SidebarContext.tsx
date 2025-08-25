// "use client";
// import React, { createContext, useContext, useState, useEffect } from "react";

// type SidebarContextType = {
//   isExpanded: boolean;
//   isMobileOpen: boolean;
//   isHovered: boolean;
//   activeItem: string | null;
//   openSubmenu: string | null;
//   toggleSidebar: () => void;
//   toggleMobileSidebar: () => void;
//   setIsHovered: (isHovered: boolean) => void;
//   setActiveItem: (item: string | null) => void;
//   toggleSubmenu: (item: string) => void;
// };

// const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

// export const useSidebar = () => {
//   const context = useContext(SidebarContext);
//   if (!context) {
//     throw new Error("useSidebar must be used within a SidebarProvider");
//   }
//   return context;
// };

// export const SidebarProvider: React.FC<{ children: React.ReactNode }> = ({
//   children,
// }) => {
//   const [isExpanded, setIsExpanded] = useState(true);
//   const [isMobileOpen, setIsMobileOpen] = useState(false);
//   const [isMobile, setIsMobile] = useState(false);
//   const [isHovered, setIsHovered] = useState(false);
//   const [activeItem, setActiveItem] = useState<string | null>(null);
//   const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

//   useEffect(() => {
//     const handleResize = () => {
//       const mobile = window.innerWidth < 768;
//       setIsMobile(mobile);
//       if (!mobile) {
//         setIsMobileOpen(false);
//       }
//     };

//     handleResize();
//     window.addEventListener("resize", handleResize);

//     return () => {
//       window.removeEventListener("resize", handleResize);
//     };
//   }, []);

//   const toggleSidebar = () => {
//     setIsExpanded((prev) => !prev);
//   };

//   const toggleMobileSidebar = () => {
//     setIsMobileOpen((prev) => !prev);
//   };

//   const toggleSubmenu = (item: string) => {
//     setOpenSubmenu((prev) => (prev === item ? null : item));
//   };

//   return (
//     <SidebarContext.Provider
//       value={{
//         isExpanded: isMobile ? false : isExpanded,
//         isMobileOpen,
//         isHovered,
//         activeItem,
//         openSubmenu,
//         toggleSidebar,
//         toggleMobileSidebar,
//         setIsHovered,
//         setActiveItem,
//         toggleSubmenu,
//       }}
//     >
//       {children}
//     </SidebarContext.Provider>
//   );
// };
// sidebar-context-factory.tsx
"use client";

import { init } from "next/dist/compiled/webpack/webpack";
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  ReactNode,
  SetStateAction,
} from "react";

export type SidebarID = "main" | "docs";
type SidebarState = {
  isExpanded: boolean;
  isMobileOpen: boolean;
  isHovered: boolean;
  activeItem: SidebarID | null;
  openSubmenu: SidebarID | null;
};

type SidebarContextType = {
  getSidebarState: (id: SidebarID) => SidebarState;
  toggleSidebar: (id: SidebarID) => void;
  toggleMobileSidebar: (id: SidebarID) => void;
  setIsHovered: (id: SidebarID, isHovered: boolean) => void;
  setActiveItem: (id: SidebarID, item: SidebarID | null) => void;
  toggleSubmenu: (id: SidebarID, item: SidebarID) => void;
  initSidebar: (id: SidebarID) => void;
};

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export const useSidebar = (id?: SidebarID) => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  if (!id) id = "main";
  const state = context.getSidebarState(id);
  useEffect(() => {
    context.initSidebar(id);
  }, [id, context.initSidebar]);
  return {
    ...state,
    toggleSidebar: () => context.toggleSidebar(id),
    toggleMobileSidebar: () => context.toggleMobileSidebar(id),
    setIsHovered: (hovered: boolean) => context.setIsHovered(id, hovered),
    setActiveItem: (item: SidebarID | null) => context.setActiveItem(id, item),
    toggleSubmenu: (item: SidebarID) => context.toggleSubmenu(id, item),
  };
};

export const SidebarProvider = ({ children }: { children: ReactNode }) => {
  const [sidebarStates, setSidebarStates] = useState<
    Record<string, SidebarState>
  >({});

  const isMobileOpen = useMemo(
    () => typeof window !== "undefined" && window.innerWidth < 768,
    []
  );

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setSidebarStates((prev) => {
        const updated: typeof prev = {};
        for (const key in prev) {
          updated[key] = {
            ...prev[key],
            isMobileOpen: mobile ? prev[key].isMobileOpen : false,
          };
        }
        return updated;
      });
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const ensureSidebar = useCallback((id: SidebarID) => {
    setSidebarStates((prev: Record<SidebarID, SidebarState>) => {
      if (prev[id]) return prev;
      return {
        ...prev,
        [id]: {
          isExpanded: true,
          isMobileOpen: false,
          isHovered: false,
          activeItem: null,
          openSubmenu: null,
        },
      };
    });
  }, []);
  const initSidebar = useCallback((id: SidebarID) => {
    setSidebarStates((prev: Record<SidebarID, SidebarState>) => {
      if (prev[id]) return prev;
      return {
        ...prev,
        [id]: {
          isExpanded: true,
          isMobileOpen: false,
          isHovered: false,
          activeItem: null,
          openSubmenu: null,
        },
      };
    });
  }, []);

  const getSidebarState = useCallback(
    (id: SidebarID): SidebarState => {
      return (
        sidebarStates[id] || {
          isExpanded: true,
          isMobileOpen: false,
          isHovered: false,
          activeItem: null,
          openSubmenu: null,
        }
      );
    },
    [sidebarStates, ensureSidebar]
  );

  const updateState = useCallback(
    (id: SidebarID, updater: (state: SidebarState) => SidebarState) => {
      setSidebarStates((prev) => ({
        ...prev,
        [id]: updater(
          prev[id] || {
            isExpanded: true,
            isMobileOpen: false,
            isHovered: false,
            activeItem: null,
            openSubmenu: null,
          }
        ),
      }));
    },
    []
  );

  const toggleSidebar = useCallback(
    (id: SidebarID) => {
      updateState(id, (state) => ({ ...state, isExpanded: !state.isExpanded }));
    },
    [updateState]
  );

  const toggleMobileSidebar = useCallback(
    (id: SidebarID) => {
      updateState(id, (state) => ({
        ...state,
        isMobileOpen: !state.isMobileOpen,
      }));
    },
    [updateState]
  );

  const setIsHovered = useCallback(
    (id: SidebarID, hovered: boolean) => {
      updateState(id, (state) => ({ ...state, isHovered: hovered }));
    },
    [updateState]
  );

  const setActiveItem = useCallback(
    (id: SidebarID, item: SidebarID | null) => {
      updateState(id, (state) => ({ ...state, activeItem: item }));
    },
    [updateState]
  );

  const toggleSubmenu = useCallback(
    (id: SidebarID, item: SidebarID) => {
      updateState(id, (state) => ({
        ...state,
        openSubmenu: state.openSubmenu === item ? null : item,
      }));
    },
    [updateState]
  );

  const contextValue = useMemo(
    () => ({
      getSidebarState,
      toggleSidebar,
      toggleMobileSidebar,
      setIsHovered,
      setActiveItem,
      toggleSubmenu,
      isMobileOpen,
      initSidebar,
    }),
    [
      getSidebarState,
      toggleSidebar,
      toggleMobileSidebar,
      setIsHovered,
      setActiveItem,
      toggleSubmenu,
      isMobileOpen,
      initSidebar,
    ]
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      {children}
    </SidebarContext.Provider>
  );
};
