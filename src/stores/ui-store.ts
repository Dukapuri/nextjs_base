"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type UiState = {
  density: "comfortable" | "compact";
  themeMode: "light" | "dark";
  sidebarOpen: boolean;
  activeModal: string | null;
  setDensity: (density: UiState["density"]) => void;
  setThemeMode: (themeMode: UiState["themeMode"]) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  openModal: (modalId: string) => void;
  closeModal: () => void;
};

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      density: "comfortable",
      themeMode: "light",
      sidebarOpen: true,
      activeModal: null,
      setDensity: (density) => set({ density }),
      setThemeMode: (themeMode) => set({ themeMode }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
      openModal: (modalId) => set({ activeModal: modalId }),
      closeModal: () => set({ activeModal: null })
    }),
    {
      name: "next-base-ui"
    }
  )
);
