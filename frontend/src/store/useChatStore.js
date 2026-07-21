import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { useAuthStore } from "./useAuthStore";

export const useChatStore = create((set, get) => ({
  messages: [],
  users: [],
  selectedUser: null,
  isUsersLoading: false,
  isMessagesLoading: false,

  getUsers: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/messages/users");
      set({ users: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch users");
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMessages: async (userId) => {
    set({ isMessagesLoading: true });
    try {
      const res = await axiosInstance.get(`/messages/${userId}`);
      set({ messages: res.data });
      // When we get messages for a user, mark them as seen
      get().markAsSeen(userId);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch messages");
    } finally {
      set({ isMessagesLoading: false });
    }
  },

  sendMessage: async (messageData) => {
    const { selectedUser, messages } = get();
    try {
      const res = await axiosInstance.post(`/messages/send/${selectedUser._id}`, messageData);
      set({ messages: [...messages, res.data] });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send message");
    }
  },

  markAsSeen: async (userId) => {
    try {
      await axiosInstance.put(`/messages/seen/${userId}`);
    } catch (error) {
      console.log("Error marking messages as seen:", error);
    }
  },

  setSelectedUser: (selectedUser) => {
    set({ selectedUser });
    if (selectedUser) {
      get().getMessages(selectedUser._id);
    }
  },

  // Socket action: handle new message
  addMessage: (message) => {
    const { selectedUser, messages } = get();
    // Only add if it's from the selected user
    if (selectedUser && message.senderId === selectedUser._id) {
      set({ messages: [...messages, message] });
      // Since we are looking at the chat, mark this new message as seen immediately
      get().markAsSeen(selectedUser._id);
    }
  },

  // Socket action: handle seen update
  updateMessagesSeenStatus: (receiverId) => {
    const { messages, selectedUser } = get();
    if (selectedUser && selectedUser._id === receiverId) {
      // The other user just saw our messages, update the 'seen' property on our side
      const updatedMessages = messages.map((msg) => {
        if (msg.senderId !== receiverId) {
          return { ...msg, seen: true };
        }
        return msg;
      });
      set({ messages: updatedMessages });
    }
  },

  subscribeToMessages: () => {
    const socket = useAuthStore.getState().socket;
    if (!socket) return;

    socket.on("newMessage", (message) => {
      get().addMessage(message);
    });

    socket.on("messagesSeen", ({ receiverId }) => {
      get().updateMessagesSeenStatus(receiverId);
    });
  },

  unsubscribeFromMessages: () => {
    const socket = useAuthStore.getState().socket;
    if (!socket) return;

    socket.off("newMessage");
    socket.off("messagesSeen");
  }
}));
