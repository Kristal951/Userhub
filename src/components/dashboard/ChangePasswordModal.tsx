"use client";

import { FormEvent, useState } from "react";
import { API } from "@/utils/api";
import Spinner from "../ui/Spinner";
import { useAuthStore } from "@/store/authStore";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import SuccessModal from "../ui/SuccessModal";
import { Eye, EyeOff } from "lucide-react";

type Props = {
    isOpen: boolean;
    onClose: () => void;
};

const inputClass =
    "mt-1 w-full rounded-lg border border-muted bg-muted/70 focus:bg-transparent px-3 py-2 focus:outline-primary";

const ChangePasswordModal = ({ isOpen, onClose }: Props) => {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const { changePassword, setUser } = useAuthStore()

    const resetFields = () => {
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setError("");
        setSuccess(false);

        setShowCurrentPassword(false);
        setShowNewPassword(false);
        setShowConfirmPassword(false);
    };

    const handleClose = () => {
        if (saving) return;

        resetFields();
        onClose();
        setUser(null)
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (saving) return;

        setError("");

        if (newPassword.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (newPassword.length > 128) {
            setError("Password must contain not exceed 128 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (currentPassword === newPassword) {
            setError("New password must be different from your current password.");
            return;
        }

        setSaving(true);

        const data = {
            currentPassword,
            newPassword,
            confirmNewPassword: confirmPassword
        }

        try {
            const res = await changePassword(data)

            if (res.success) {
                setCurrentPassword("");
                setNewPassword("");
                setConfirmPassword("");
                setSuccess(true);

            } else {
                toast.error(res.message);
            }

        } finally {
            setSaving(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div
            onClick={() => {
                if (!saving) onClose();
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="change-password-title"
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            >
                <div className="mb-6">
                    <h2
                        id="change-password-title"
                        className="text-xl font-bold text-text font-heading"
                    >
                        Change Password
                    </h2>

                    <p className="mt-1 text-sm text-muted-foreground font-sans">
                        Update your account password.
                    </p>
                </div>

                {success ? (
                    <SuccessModal
                        isOpen={success}
                        onClose={handleClose}
                        title="Password changed!"
                        description="Your password has been updated. Please log in again to continue."
                        buttonText="Back to login"
                        onAction={handleClose}
                    />
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <label className="block text-sm font-medium font-sans">
                            Current password

                            <div className="relative">
                                <input
                                    type={showCurrentPassword ? "text" : "password"}
                                    autoComplete="current-password"
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    disabled={saving}
                                    required
                                    className={`${inputClass} pr-12`}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                    aria-label={showCurrentPassword ? "Hide password" : "Show password"}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
                                >
                                    {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </label>

                        <label className="block text-sm font-medium font-sans">
                            New password

                            <div className="relative">
                                <input
                                    type={showNewPassword ? "text" : "password"}
                                    autoComplete="new-password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    disabled={saving}
                                    minLength={8}
                                    maxLength={128}
                                    required
                                    className={`${inputClass} pr-12`}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowNewPassword(!showNewPassword)}
                                    aria-label={showNewPassword ? "Hide password" : "Show password"}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
                                >
                                    {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </label>

                        <label className="block text-sm font-medium font-sans">
                            Confirm new password

                            <div className="relative">
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    autoComplete="new-password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    disabled={saving}
                                    required
                                    className={`${inputClass} pr-12`}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
                                >
                                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </label>

                        {error && (
                            <p role="alert" className="text-sm text-red-600 font-sans">
                                {error}
                            </p>
                        )}

                        <div className="flex justify-end gap-3 pt-3">
                            <button
                                type="button"
                                onClick={() => {
                                    if (saving) return;

                                    resetFields();
                                    onClose();
                                }}
                                disabled={saving}
                                className="rounded-lg border border-slate-300 px-4 font-sans hover:bg-muted/50 py-2 text-sm font-medium"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={saving}
                                className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold font-sans text-white disabled:opacity-60"
                            >
                                {saving ? <Spinner w={5} h={5} /> : "Change password"}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default ChangePasswordModal;