import axios from "axios";
import { isDev } from "./func";

export const API = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401 && isDev()) {
        console.log("Unauthorized");
      }
    }

    return Promise.reject(error);
  },
);
