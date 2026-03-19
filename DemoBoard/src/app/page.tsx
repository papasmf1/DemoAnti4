"use client";

import { useState } from "react";
import { LoginForm } from "@/components/login-form";
import { SignUpForm } from "@/components/signup-form";

export default function Home() {
  const [view, setView] = useState<"login" | "signup">("login");

  return (
    <div className="flex min-h-svh items-center justify-center p-6 md:p-10 bg-muted/50">
      <div className="w-full max-w-sm">
        {view === "login" ? (
          <LoginForm onToggleView={() => setView("signup")} />
        ) : (
          <SignUpForm onToggleView={() => setView("login")} />
        )}
      </div>
    </div>
  );
}
