"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { TOO_MANY_ATTEMPTS } from "@/lib/login";

const inputClass =
  "mt-1 block w-full rounded-xl border border-neutral-300 bg-transparent px-3 py-2.5 text-base focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600 dark:border-neutral-700";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const result = await signIn("credentials", { email, password, redirect: false });
      if (result?.ok) {
        window.location.assign("/connexions");
        return;
      }
      setError(
        result?.error === TOO_MANY_ATTEMPTS
          ? "Trop de tentatives. Réessayez dans 15 minutes."
          : "Email ou mot de passe incorrect."
      );
    } catch {
      setError("La connexion n'a pas abouti. Réessayez.");
    }
    setSending(false);
  }

  return (
    <main className="mx-auto px-5 py-12">
      <div className="max-w-sm">
        <h1 className="text-[2rem] font-semibold leading-tight">Connexion</h1>
        <form onSubmit={handleSubmit}>
          <label className="mt-5 block text-sm font-medium">
            Email
            <input
              type="email"
              autoComplete="username"
              className={inputClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label className="mt-5 block text-sm font-medium">
            Mot de passe
            <input
              type="password"
              autoComplete="current-password"
              className={inputClass}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          {error && (
            <p role="alert" className="mt-5 text-sm text-red-700 dark:text-red-400">
              {error}
            </p>
          )}
          <button
            disabled={sending}
            className="mt-5 rounded-xl bg-emerald-700 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-50"
          >
            Se connecter
          </button>
        </form>
      </div>
    </main>
  );
}
