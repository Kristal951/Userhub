"use client";

import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";

const Dashboard = () => {
  const { logout, isLoggingOut } = useAuthStore();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      router.replace("/auth");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex h-dvh w-full items-center justify-center">
      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
        className="rounded-lg bg-primary px-6 py-3 font-semibold text-white disabled:opacity-60"
      >
        {isLoggingOut ? "Logging out..." : "Logout"}
      </button>
    </div>
  );
};

export default Dashboard;