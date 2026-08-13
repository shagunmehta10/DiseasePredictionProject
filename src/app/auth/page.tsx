"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type Mode = "login" | "signup" | "forgot";

export default function AuthPage() {
  const router = useRouter();

  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function clearMessages() {
    setMessage("");
    setError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    clearMessages();
    setLoading(true);

    try {
      if (mode === "signup") {
        const response = await fetch("/api/auth/sign-up/email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data?.message ||
              data?.error?.message ||
              "Unable to create your account."
          );
        }

        setMessage("Account created successfully. You are now logged in.");

        setTimeout(() => {
          router.push("/");
          router.refresh();
        }, 800);

        return;
      }

      if (mode === "login") {
        const response = await fetch("/api/auth/sign-in/email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data?.message ||
              data?.error?.message ||
              "Invalid email or password."
          );
        }

        setMessage("Login successful.");

        setTimeout(() => {
          router.push("/");
          router.refresh();
        }, 500);

        return;
      }

      if (mode === "forgot") {
        const response = await fetch("/api/auth/request-password-reset", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            redirectTo: `${window.location.origin}/auth/reset-password`,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data?.message ||
              data?.error?.message ||
              "Unable to request a password reset."
          );
        }

        setMessage(
          "If an account exists for this email, password reset instructions have been requested."
        );

        return;
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-lg shadow-teal-200">
            <span className="text-2xl font-bold">C</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            CareFlow
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Secure access to your healthcare platform
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50">
          {mode !== "forgot" && (
            <div className="mb-8 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  clearMessages();
                  setMode("login");
                }}
                className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                  mode === "login"
                    ? "bg-white text-teal-700 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                Login
              </button>

              <button
                type="button"
                onClick={() => {
                  clearMessages();
                  setMode("signup");
                }}
                className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                  mode === "signup"
                    ? "bg-white text-teal-700 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                Sign Up
              </button>
            </div>
          )}

          <div className="mb-7">
            <h2 className="text-2xl font-bold text-slate-900">
              {mode === "login" && "Welcome back"}
              {mode === "signup" && "Create your account"}
              {mode === "forgot" && "Forgot your password?"}
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              {mode === "login" &&
                "Sign in to access your predictions and health information."}

              {mode === "signup" &&
                "Create an account to securely save your health predictions."}

              {mode === "forgot" &&
                "Enter your email and we'll send instructions to reset your password."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === "signup" && (
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Full name
                </label>

                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Shagun"
                  required
                  autoComplete="name"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                required
                autoComplete="email"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
              />
            </div>

            {mode !== "forgot" && (
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>

                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={8}
                  autoComplete={
                    mode === "signup" ? "new-password" : "current-password"
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
                />

                {mode === "signup" && (
                  <p className="mt-2 text-xs text-slate-400">
                    Password must contain at least 8 characters.
                  </p>
                )}
              </div>
            )}

            {mode === "login" && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    clearMessages();
                    setMode("forgot");
                  }}
                  className="text-sm font-semibold text-teal-600 hover:text-teal-700"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            {message && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-teal-600 px-5 py-3.5 font-semibold text-white shadow-lg shadow-teal-200 transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Please wait..."
                : mode === "login"
                  ? "Login"
                  : mode === "signup"
                    ? "Create Account"
                    : "Send Reset Instructions"}
            </button>
          </form>

          {mode === "forgot" && (
            <button
              type="button"
              onClick={() => {
                clearMessages();
                setMode("login");
              }}
              className="mt-6 w-full text-center text-sm font-semibold text-slate-500 hover:text-teal-600"
            >
              ← Back to login
            </button>
          )}
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-slate-400">
          By continuing, you agree to use CareFlow responsibly.
          <br />
          Healthcare predictions are for informational purposes only.
        </p>
      </div>
    </main>
  );
}