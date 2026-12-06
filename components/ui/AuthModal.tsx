"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@stores/useAuthStore";

interface AuthModalProps {
  open: boolean;
  mode: "login" | "signup";
  onClose: () => void;
  onModeChange: (mode: "login" | "signup") => void;
}

export function AuthModal({ open, mode, onClose, onModeChange }: AuthModalProps) {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const demoEmail = email.trim() || "demo@binance.test";
    login(demoEmail, "demo-api-key");
    onClose();
    router.push("/dashboard");
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
        className="w-full max-w-md rounded-2xl border border-border-default bg-bg-secondary p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-yellow">Demo account</p>
            <h2 id="auth-title" className="mt-2 text-2xl font-semibold text-white">
              {mode === "login" ? "Log in" : "Create account"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg px-2 py-1 text-xl text-text-secondary hover:bg-bg-elevated hover:text-white"
          >
            x
          </button>
        </div>

        <p className="mt-3 text-sm text-text-secondary">
          This is a demo. Any email and password are accepted; no real credentials are sent or stored.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <label className="block text-sm text-text-primary">
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="demo@binance.test"
              className="mt-2 w-full rounded-lg border border-border-default bg-bg-primary px-3 py-2.5 text-text-primary outline-none placeholder:text-text-muted focus:border-brand-yellow"
            />
          </label>
          <label className="block text-sm text-text-primary">
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter any password"
              className="mt-2 w-full rounded-lg border border-border-default bg-bg-primary px-3 py-2.5 text-text-primary outline-none placeholder:text-text-muted focus:border-brand-yellow"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-lg bg-brand-yellow px-4 py-3 text-sm font-semibold text-bg-primary transition hover:bg-brand-yellow-dim"
          >
            {mode === "login" ? "Enter demo" : "Sign up for demo"}
          </button>
        </form>

        <button
          type="button"
          onClick={() => onModeChange(mode === "login" ? "signup" : "login")}
          className="mt-4 w-full text-center text-sm text-text-secondary hover:text-brand-yellow"
        >
          {mode === "login" ? "New here? Create a demo account" : "Already have a demo account? Log in"}
        </button>
      </div>
    </div>
  );
}
