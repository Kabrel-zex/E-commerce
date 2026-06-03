import { create } from "zustand";

interface NotificationsState {
  unreadCount: number;
  setUnreadCount: (n: number) => void;
  increment: () => void;
  decrement: () => void;
}

export const useNotificationsStore = create<NotificationsState>()((set, get) => ({
  unreadCount: 0,
  setUnreadCount: (n) => set({ unreadCount: n }),
  increment: () => set({ unreadCount: get().unreadCount + 1 }),
  decrement: () => set({ unreadCount: Math.max(0, get().unreadCount - 1) }),
}));
