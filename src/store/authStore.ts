import { API } from "@/utils/api";
import {
  AuthStore,
  ChangePasswordData,
  EditProfileData,
  LoginData,
  RegisterData,
} from "@/utils/types";
import axios from "axios";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create<AuthStore>()(
  persist<AuthStore, [], [], Pick<AuthStore, "user">>(
    (set) => ({
      user: null,
      isLoading: false,
      error: null,
      isLoggingOut: false,
      hasFetchedUser: false,

      setUser: (user) => set({ user }),

      fetchUser: async () => {
        set({ isLoading: true, error: null });

        try {
          const response = await API.get("/auth/me");

          set({
            user: response.data.user,
            hasFetchedUser: true,
          });
        } catch (error: unknown) {
          if (axios.isAxiosError(error)) {
            if (error.response?.status === 401) {
              set({ user: null });
              return;
            }

            const message =
              error.response?.data?.message || "Failed to fetch user.";

            set({ error: message });

            console.error("Fetch user error:", {
              status: error.response?.status,
              message,
              data: error.response?.data,
            });
          } else {
            set({ error: "An unexpected error occurred." });
            console.error(error);
          }
        } finally {
          set({
            isLoading: false,
            hasFetchedUser: true,
          });
        }
      },

      register: async (data: RegisterData) => {
        set({ error: null });

        try {
          const response = await API.post("/auth/register", {
            data,
          });

          set({
            user: response.data.user,
            hasFetchedUser: true,
          });

          return {
            success: response.data.success,
            message: response.data.message,
          };
        } catch (error: unknown) {
          const message = axios.isAxiosError(error)
            ? error.response?.data?.message || "Unable to register."
            : "An unexpected error occurred.";

          set({ error: message });

          return {
            success: false,
            message,
          };
        }
      },

      login: async (data: LoginData) => {
        set({ error: null });

        try {
          const response = await API.post("/auth/login", {
            data,
          });

          set({
            user: response.data.user,
            hasFetchedUser: true,
            error: null,
          });

          return {
            success: response.data.success,
            message: response.data.message,
          };
        } catch (error: unknown) {
          const message = axios.isAxiosError(error)
            ? error.response?.data?.message ||
              "Unable to connect to the server."
            : "An unexpected error occurred.";

          set({ error: message });

          return {
            success: false,
            message,
          };
        }
      },

      logout: async () => {
        set({ isLoggingOut: true, error: null });

        try {
          const response = await API.post("/auth/logout");

          set({
            user: null,
            hasFetchedUser: true,
            error: null,
          });

          return {
            success: response.data.success,
            message: response.data.message,
          };
        } catch (error: unknown) {
          const message = axios.isAxiosError(error)
            ? error.response?.data?.message || "Logout failed."
            : "An unexpected error occurred.";

          set({ error: message });

          return {
            success: false,
            message,
          };
        } finally {
          set({ isLoggingOut: false });
        }
      },

      changePassword: async (data: ChangePasswordData) => {
        set({ error: null });

        try {
          const response = await API.patch("/auth/change-password", { data });

          set({ hasFetchedUser: true, error: null });

          return {
            success: response.data.success,
            message: response.data.message,
          };
        } catch (error) {
          const message = axios.isAxiosError(error)
            ? error.response?.data?.message || "Password change failed."
            : "An unexpected error occurred.";

          set({ error: message });

          return {
            success: false,
            message,
          };
        }
      },

      editProfile: async (data: EditProfileData) => {
        set({ error: null });

        try {
          const response = await API.patch("/profile", { data })
          console.log(response.data);

          set({ user: response.data.user, hasFetchedUser: true, error: null });

          return {
            success: response.data.success,
            message: response.data.message,
          };
        } catch (error) {
          const message = axios.isAxiosError(error)
            ? error.response?.data?.message || "Password change failed."
            : "An unexpected error occurred.";

          set({ error: message });

          return {
            success: false,
            message,
          };
        }
      },
    }),

    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
      }),
    },
  ),
);
