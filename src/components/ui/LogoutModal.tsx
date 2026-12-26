"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

type Props = {
    isOpen: boolean;
    onClose: () => void;
};

const LogoutModal = ({ isOpen, onClose }: Props) => {
    const { logout } = useAuthStore();
    const [isLoading, setIsLoading] = useState(false);

    const handleLogout = async () => {
        setIsLoading(true);
        try {
            await logout();
            onClose();
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-background p-6 shadow-xl">
                <div className="flex flex-col items-center text-center">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
                        <LogOut size={26} />
                    </div>

                    <h2 className="font-heading text-xl font-semibold">
                        Log out of UserHub?
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Are you sure you want to log out of your account?
                        You can always log back in.
                    </p>
                </div>

                <div className="mt-6 flex gap-3">
                    <button
                        onClick={onClose}
                        disabled={isLoading}
                        className="flex-1 rounded-lg border px-4 py-2.5 font-medium"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleLogout}
                        disabled={isLoading}
                        className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 font-medium text-white hover:bg-red-700 disabled:opacity-60"
                    >
                        {isLoading ? "Logging out..." : "Log out"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LogoutModal;