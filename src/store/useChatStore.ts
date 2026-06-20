import { create } from 'zustand';
import { ChatState, Message } from '../types';
import { generateId, DEFAULT_STREAM_SPEED } from '../utils/constants';

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  isLoading: false,
  streamSpeed: DEFAULT_STREAM_SPEED,

  addMessage: (message) => {
    const newMessage: Message = {
      ...message,
      id: generateId(),
      createdAt: Date.now()
    };
    set((state) => ({
      messages: [...state.messages, newMessage]
    }));
    return newMessage;
  },

  updateMessage: (id, content, isStreaming) => {
    set((state) => ({
      messages: state.messages.map((msg) =>
        msg.id === id
          ? { ...msg, content, isStreaming: isStreaming ?? msg.isStreaming }
          : msg
      )
    }));
  },

  clearMessages: () => {
    set({ messages: [] });
  },

  setStreamSpeed: (speed) => {
    set({ streamSpeed: speed });
  },

  setLoading: (loading) => {
    set({ isLoading: loading });
  }
}));
