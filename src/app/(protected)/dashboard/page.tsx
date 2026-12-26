"use client";

import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import EditProfileModal from "@/components/dashboard/EditProfileModal";
import { Modal } from "@/utils/types";
import ChangePasswordModal from "@/components/dashboard/ChangePasswordModal";
import LogoutModal from "@/components/ui/LogoutModal";

const cardClass =
  "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm";

const Dashboard = () => {
  const router = useRouter();
  const { user, logout, isLoggingOut } = useAuthStore();
  const [openModal, setOpenModal] = useState<Modal | null>(null);

  const initials = user?.fullname
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-GB", {
      month: "long",
      year: "numeric",
    })
    : "—";

  const handleLogout = async () => {
    try {
      await logout();
      router.replace("/auth");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="min-h-dvh bg-background text-text">
      <header className="border-b border-muted bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <span className="text-xl font-bold text-primary">
            UserHub
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-5 py-8">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl font-heading">
            Dashboard
          </h1>

          <p className="mt-1 text-muted-foreground font-sans">
            Welcome back! Here's your account overview.
          </p>
        </div>

        {!user ? (
          <div className={`${cardClass} h-80 animate-pulse`} />
        ) : (
          <>
            <section className="rounded-2xl bg-primary p-6 text-white sm:p-8">
              <div className="flex items-center gap-5">
                <div className="flex size-20 shrink-0 items-center justify-center rounded-full bg-white/20 font-heading text-2xl font-bold">
                  {initials}
                </div>

                <div className="min-w-0">
                  <h2 className="wrap-break-word text-2xl font-heading font-bold sm:text-3xl">
                    {user.fullname}
                  </h2>

                  <p className="break-all text-white/85 font-sans">
                    {user.email}
                  </p>
                </div>
              </div>
            </section>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className={cardClass}>
                <p className="text-sm text-muted-foreground font-heading ">
                  Account status
                </p>

                <div className="mt-2 flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-green-500" />

                  <span className="text-lg font-semibold text-green-700 font-sans">
                    Active
                  </span>
                </div>
              </div>

              <div className={cardClass}>
                <p className="text-sm text-muted-foreground font-heading ">
                  Member since
                </p>

                <p className="mt-2 text-lg font-semibold font-sans">
                  {joinedDate}
                </p>
              </div>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-3">
              <section className={`${cardClass} lg:col-span-2`}>
                <h2 className="mb-4 text-lg font-bold font-heading">
                  Personal information
                </h2>

                <dl className="divide-y divide-slate-200">
                  <div className="flex flex-wrap justify-between gap-2 py-4">
                    <dt className="text-muted-foreground">Full name</dt>
                    <dd className="font-medium font-sans">{user.fullname}</dd>
                  </div>

                  <div className="flex flex-wrap justify-between gap-2 py-4">
                    <dt className="text-muted-foreground">Username</dt>

                    <dd className="font-sans font-semibold text-primary">
                      @{user.username}
                    </dd>
                  </div>

                  <div className="flex flex-wrap justify-between gap-2 py-4">
                    <dt className="text-muted-foreground">Email</dt>
                    <dd className="break-all font-medium font-sans">
                      {user.email}
                    </dd>
                  </div>

                  <div className="flex flex-wrap justify-between gap-2 py-4">
                    <dt className="text-muted-foreground">Phone</dt>
                    <dd className="font-medium font-sans">
                      {user.phone || "Not provided"}
                    </dd>
                  </div>

                  <div className="flex flex-wrap justify-between gap-2 py-4">
                    <dt className="text-muted-foreground">Bio</dt>
                    <dd className="max-w-full wrap-break-word font-medium font-sans">
                      {user.bio || "Not provided"}
                    </dd>
                  </div>
                </dl>
              </section>

              <section className={cardClass}>
                <h2 className="text-lg font-bold font-heading">
                  Quick actions
                </h2>

                <p className="mt-1 text-sm text-muted-foreground font-sans">
                  Manage your account.
                </p>

                <div className="mt-5 space-y-3">
                  <button
                    onClick={() => setOpenModal('profile')}
                    className="flex font-sans w-full items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-primary hover:bg-blue-50"
                  >
                    <span className="font-medium">Edit profile</span>
                    <span className="text-primary">→</span>
                  </button>

                  <button
                    onClick={() => setOpenModal('password')}
                    className="flex w-full font-sans items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-primary hover:bg-blue-50"
                  >
                    <span className="font-medium">Change password</span>
                    <span className="text-primary">→</span>
                  </button>

                  <button
                    onClick={()=> setOpenModal("logout")}
                    disabled={isLoggingOut}
                    className="flex font-sans w-full items-center justify-between rounded-xl border border-slate-200 p-4 text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                  >
                    <span className="font-medium">
                      {isLoggingOut ? "Logging out..." : "Log out"}
                    </span>

                    <span>→</span>
                  </button>
                </div>
              </section>
            </div>
          </>
        )}
      </main>

      <EditProfileModal
        isOpen={openModal === "profile"}
        onClose={() => setOpenModal(null)}
      />

      <ChangePasswordModal
        isOpen={openModal === "password"}
        onClose={() => setOpenModal(null)}
      />

      <LogoutModal
        isOpen={openModal === "logout"}
        onClose={()=> setOpenModal(null)}
      />
    </div>
  );
};

export default Dashboard;