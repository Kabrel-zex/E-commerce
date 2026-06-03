import { create } from "zustand";
import type { ChatMessage } from "@/types/ai.types";

interface ChatbotState {
  isOpen: boolean;
  sessionId: string | null;
  messages: ChatMessage[];
  isTyping: boolean;
  toggle: () => void;
  open: () => void;
  close: () => void;
  addMessage: (msg: ChatMessage) => void;
  setTyping: (v: boolean) => void;
  reset: () => void;
}

export const useChatbotStore = create<ChatbotState>()((set) => ({
  isOpen: false,
  sessionId: null,
  messages: [],
  isTyping: false,
  toggle: () => set((s) => ({ isOpen: !s.isOpen })),
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  addMessage: (msg) => set((s) => ({ messages: [...s.messages, msg] })),
  setTyping: (v) => set({ isTyping: v }),
  reset: () => set({ sessionId: null, messages: [], isTyping: false }),
}));
