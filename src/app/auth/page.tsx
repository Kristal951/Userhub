"use client";

import { AuthMode } from "@/utils/types";
import { useState } from "react";
import Login from "./login";
import Register from "./register";

const Page = () => {
  const [mode, setMode] = useState<AuthMode>("login");

  return (
    <div className="flex min-h-dvh w-full items-center justify-center px-4 py-6 sm:px-6 lg:px-8">
      {mode === "login" ? (
        <Login setMode={setMode} />
      ) : (
        <Register setMode={setMode} />
      )}
    </div>
  );
};

export default Page;