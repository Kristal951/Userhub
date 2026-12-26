"use client";

import Spinner from "@/components/ui/Spinner";
import { useAuthStore } from "@/store/authStore";
import { AuthMode } from "@/utils/types";
import { Eye, EyeOff, Lock, Mail, User, AtSign } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "sonner";

const Register = ({ setMode }: { setMode: (mode: AuthMode) => void }) => {
  const [fullname, setFullname] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false)

  const register = useAuthStore((state) => state.register)
  const router = useRouter()

  const inputStyle =
    "h-12 w-full rounded-lg border border-gray-300 bg-background pl-10 pr-4 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

  const iconStyle =
    "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground";

  const data = {
    fullname,
    username,
    email,
    password,
    confirmPassword
  }

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await register(data);

      if (res.success) {
        toast.success(res.message);
        router.replace("/dashboard");
      } else {
        toast.error(res.message);
      }

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-muted bg-background p-6 shadow-xl sm:p-8">
      <div className="mb-8 text-center">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Welcome to <span className="text-primary">UserHub</span>
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Create an account to get started.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-1">
          <label htmlFor="fullName" className="text-sm font-medium">
            Full name
          </label>

          <div className="relative">
            <User size={18} className={iconStyle} />

            <input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              required
              className={inputStyle}
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="username" className="text-sm font-medium">
            Username
          </label>

          <div className="relative">
            <AtSign size={18} className={iconStyle} />

            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              required
              className={inputStyle}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-medium">
            Email address
          </label>

          <div className="relative">
            <Mail size={18} className={iconStyle} />

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              required
              className={inputStyle}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="password" className="text-sm font-medium">
            Password
          </label>

          <div className="relative">
            <Lock size={18} className={iconStyle} />

            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              required
              className={`${inputStyle} pr-12`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="confirmPassword" className="text-sm font-medium">
            Confirm password
          </label>

          <div className="relative">
            <Lock size={18} className={iconStyle} />

            <input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm your password"
              required
              className={`${inputStyle} pr-12`}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="h-12 w-full rounded-lg bg-primary font-semibold text-white transition hover:opacity-90"
        >
          {
            loading ? <Spinner h={6} w={6} /> : 'Create Account'
          }
        </button>
      </form>

      <div className="mt-6 border-t border-muted pt-5 text-center text-sm">
        Already have an account?{" "}
        <button
          type="button"
          onClick={() => setMode("login")}
          className="font-semibold text-primary hover:underline"
        >
          Sign in
        </button>
      </div>
    </div>
  );
};

export default Register;