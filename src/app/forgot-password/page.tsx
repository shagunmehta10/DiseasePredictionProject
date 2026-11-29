"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setError("");

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    setLoading(true);

    try {
      const { error: resetError } = await authClient.requestPasswordReset({
        email: email.trim(),
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (resetError) throw new Error(resetError.message || "Unable to send reset instructions.");
      setSent(true);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Unable to process your request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fffaf5]">

      <div className="flex min-h-screen items-center justify-center px-6">

        <div className="w-full max-w-md">

          {/* Logo */}
          <div className="mb-8 text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-2xl text-white shadow-lg shadow-orange-100">
              🩺
            </div>

            <h1 className="mt-4 text-2xl font-bold">
              HealthPredict
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              AI-powered healthcare platform
            </p>

          </div>

          <div className="rounded-3xl border border-orange-100 bg-white p-7 shadow-xl shadow-orange-100/40">

            {!sent ? (
              <>
                <div className="text-center">

                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-50 text-2xl">
                    🔐
                  </div>

                  <h2 className="mt-5 text-2xl font-bold">
                    Forgot your password?
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    Enter the email address associated with your
                    account and we'll help you reset your password.
                  </p>

                </div>

                {error && (
                  <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    ⚠️ {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-7">

                  <label className="text-sm font-semibold text-slate-700">
                    Email address
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-orange-100 px-4 py-3 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                  />

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-5 w-full rounded-xl bg-orange-500 px-5 py-3.5 font-semibold text-white shadow-lg shadow-orange-100 transition hover:bg-orange-600 disabled:opacity-60"
                  >
                    {loading
                      ? "Sending..."
                      : "Send reset instructions"}
                  </button>

                </form>

                <div className="mt-7 text-center">

                  <Link
                    href="/login"
                    className="text-sm font-semibold text-orange-500 hover:text-orange-600"
                  >
                    ← Back to sign in
                  </Link>

                </div>
              </>
            ) : (
              <div className="text-center">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-3xl">
                  ✓
                </div>

                <h2 className="mt-5 text-2xl font-bold">
                  Check your email
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  If an account exists for{" "}
                  <span className="font-semibold text-slate-700">
                    {email}
                  </span>
                  , password reset instructions will be sent there.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setEmail("");
                  }}
                  className="mt-6 text-sm font-semibold text-orange-500 hover:text-orange-600"
                >
                  Try another email
                </button>

                <div className="mt-5">

                  <Link
                    href="/login"
                    className="inline-block rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
                  >
                    Back to sign in
                  </Link>

                </div>

              </div>
            )}

          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            HealthPredict • Secure healthcare platform
          </p>

        </div>

      </div>
    </main>
  );
}