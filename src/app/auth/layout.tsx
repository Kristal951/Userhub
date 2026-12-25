"use client";

import Spinner from "@/components/ui/Spinner";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const AuthPageLayout = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const { user, hasFetchedUser, fetchUser, isLoading } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        if (!hasFetchedUser && !isLoading) {
            fetchUser().catch(() => { });
        }
    }, [hasFetchedUser, isLoading, fetchUser]);

    useEffect(() => {
        if (hasFetchedUser && !isLoading && user) {
            router.replace("/dashboard");
        }
    }, [user, hasFetchedUser, isLoading, router]);

    if (!hasFetchedUser || isLoading) {
        return (
            <div className="flex min-h-dvh items-center justify-center">
                <Spinner />
            </div>
        );
    }
    return (
        <main
            className="relative flex min-h-dvh w-full items-center justify-center bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: "url('/images/auth-bg-image.png')",
            }}
        >
            <div className="pointer-events-none absolute inset-0 bg-black/30" />

            <div className="relative z-10 flex min-h-dvh w-full items-center justify-center px-4 py-6">
                {children}
            </div>
        </main>
    );
};

export default AuthPageLayout;