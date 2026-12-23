import { create } from "zustand";

export const authStore = create((set, get) => ({
  user: null,
  isLoading: false,
  error: null,
  isLoggingOut: false,
  hasFetchedUser: false,
}));
