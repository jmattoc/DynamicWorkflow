import { create } from 'zustand'

interface UiState {
  darkMode: boolean
  sidebarOpen: boolean
  notificationsOpen: boolean
  searchText: string
  toggleDarkMode: () => void
  toggleSidebar: () => void
  setSidebarOpen: (isOpen: boolean) => void
  setNotificationsOpen: (isOpen: boolean) => void
  setSearchText: (value: string) => void
}

/**
 * Store global de UI para layout, tema y utilidades de navegación.
 */
export const useUiStore = create<UiState>((set) => ({
  darkMode: true,
  sidebarOpen: true,
  notificationsOpen: false,
  searchText: '',
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (isOpen) => set({ sidebarOpen: isOpen }),
  setNotificationsOpen: (isOpen) => set({ notificationsOpen: isOpen }),
  setSearchText: (value) => set({ searchText: value }),
}))
