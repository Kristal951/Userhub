"use client";

import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Spinner from "../ui/Spinner";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  const loading = useAuthStore((state) => state.isLoading);
  const fetchUser = useAuthStore((state) => state.fetchUser);
  const hasFetchedUser = useAuthStore((state) => state.hasFetchedUser);
  const user = useAuthStore((state) => state.user);

  const router = useRouter();

  useEffect(() => {
    if (!hasFetchedUser && !loading) {
      fetchUser().catch(console.error);
    }
  }, [fetchUser, hasFetchedUser, loading]);

  useEffect(() => {
    if (hasFetchedUser && !loading && !user) {
      router.replace("/auth");
    }
  }, [hasFetchedUser, loading, user, router]);

  if (loading || !hasFetchedUser || !user) {
    return (
      <div className="flex min-h-dvh w-full items-center justify-center bg-background">
        <Spinner />
      </div>
    );
  }

  console.log(user)

  return <>{children}</>;
};

export default AuthLayout;