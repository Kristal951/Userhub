"use client";

import { FormEvent, useEffect, useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { API } from "@/utils/api";
import { toast } from "sonner";
import SuccessModal from "../ui/SuccessModal";

type Props = {
    isOpen: boolean;
    onClose: () => void;
};

type Fields = {
    fullname: string;
    phone: string;
    bio: string;
    username: string;
};

const EditProfileModal = ({ isOpen, onClose }: Props) => {
    const { user, editProfile } = useAuthStore();

    const [fields, setFields] = useState<Fields>({
        fullname: "",
        phone: "",
        bio: "",
        username: ''
    });

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false)

    useEffect(() => {
        if (isOpen && user) {
            setFields({
                fullname: user.fullname,
                phone: user.phone ?? "",
                bio: user.bio ?? "",
                username: user.username ?? ''
            });

            setError("");
        }
    }, [isOpen, user]);

    const handleSave = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (saving) return;

        if (fields.fullname.trim().length < 2) {
            setError("Please enter a valid full name.");
            return;
        }

        setSaving(true);

        const data = {
            fullname: fields.fullname.trim(),
            phone: fields.phone.trim(),
            bio: fields.bio.trim()
        }

        try {
            const res = await editProfile(data)

            if (res.success) {
                onClose();

            } else {
                toast.error(res.message);
            }

        } finally {
            setSaving(false);
        }
    };

    if (!isOpen || !user) return null;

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
                aria-labelledby="edit-profile-title"
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            >
                <div className="mb-6">
                    <h2
                        id="edit-profile-title"
                        className="text-xl font-bold text-text font-heading"
                    >
                        Edit Profile
                    </h2>

                    <p className="mt-1 text-sm text-muted-foreground font-sans">
                        Update your personal information.
                    </p>
                </div>

                {
                    success ? (
                        <SuccessModal
                            isOpen={success}
                            onClose={() => setSuccess(false)}
                            title="Profile updated!"
                            description="Your personal information has been updated successfully."
                            onAction={()=> setSuccess(false)}
                        />
                    ) : (
                        <form onSubmit={handleSave} className="space-y-4">
                            <label className="block text-sm font-medium font-sans">
                                Full name

                                <input
                                    value={fields.fullname}
                                    required
                                    minLength={2}
                                    maxLength={60}
                                    disabled={saving}
                                    onChange={(e) =>
                                        setFields({ ...fields, fullname: e.target.value })
                                    }
                                    className="mt-1 w-full rounded-lg border border-muted bg-muted/70 focus:bg-transparent px-3 py-2 focus:outline-primary"
                                />
                            </label>

                            <label className="block text-sm font-medium font-sans">
                                Username

                                <input
                                    value={fields.username}
                                    required
                                    minLength={2}
                                    maxLength={60}
                                    disabled={saving}
                                    onChange={(e) =>
                                        setFields({ ...fields, username: e.target.value })
                                    }
                                    className="mt-1 w-full rounded-lg border border-muted bg-muted/70 focus:bg-transparent px-3 py-2 focus:outline-primary"
                                />
                            </label>

                            <label className="block text-sm font-medium font-sans">
                                Phone number

                                <input
                                    type="tel"
                                    value={fields.phone}
                                    disabled={saving}
                                    onChange={(e) =>
                                        setFields({ ...fields, phone: e.target.value })
                                    }
                                    className="mt-1 w-full rounded-lg border border-muted bg-muted/70 focus:bg-transparent px-3 py-2 focus:outline-primary"
                                />
                            </label>

                            <label className="block text-sm font-medium font-sans">
                                Bio

                                <textarea
                                    rows={3}
                                    maxLength={500}
                                    value={fields.bio}
                                    disabled={saving}
                                    onChange={(e) =>
                                        setFields({ ...fields, bio: e.target.value })
                                    }
                                    className="mt-1 w-full resize-none rounded-lg border border-muted bg-muted/70 focus:bg-transparent px-3 py-2 focus:outline-primary"
                                />

                                <span className="text-xs text-muted-foreground">
                                    {fields.bio.length}/500
                                </span>
                            </label>

                            {error && (
                                <p role="alert" className="text-sm text-red-600">
                                    {error}
                                </p>
                            )}

                            <div className="flex justify-end gap-3 pt-3">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    disabled={saving}
                                    className="rounded-lg border border-gray-300 hover:bg-muted/50 transition px-4 py-2 text-sm font-medium"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
                                >
                                    {saving ? "Saving..." : "Save changes"}
                                </button>
                            </div>
                        </form>
                    )
                }


            </div>
        </div>
    );
};

export default EditProfileModal;