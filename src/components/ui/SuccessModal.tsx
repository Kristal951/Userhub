"use client";

import { CircleCheck, X } from "lucide-react";

type SuccessModalProps = {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    description: string;
    buttonText?: string;
    onAction?: () => void;
};

const SuccessModal = ({
    isOpen,
    onClose,
    title,
    description,
    buttonText = "Done",
    onAction,
}: SuccessModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close modal"
                    className="absolute right-4 top-4 rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                    <X size={20} />
                </button>

                <div className="flex flex-col items-center space-y-5 py-4 text-center">
                    <div className="flex size-20 items-center justify-center rounded-full bg-green-50 ring-8 ring-green-50/50">
                        <CircleCheck
                            size={44}
                            strokeWidth={1.8}
                            className="text-green-600"
                        />
                    </div>

                    <div role="status" className="space-y-2">
                        <h2 className="font-heading text-2xl font-bold text-text">
                            {title}
                        </h2>

                        <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                            {description}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onAction ?? onClose}
                        className="w-full rounded-xl bg-primary px-4 py-3 font-sans text-sm font-semibold text-white transition hover:bg-primary/90"
                    >
                        {buttonText}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SuccessModal;