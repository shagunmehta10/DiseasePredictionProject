"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function SignupPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async (e: FormEvent) => {
    e.preventDefault();

    setError("");

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all required fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { error: authError } = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
      });

      if (authError) {
        setError(authError.message || "Unable to create your account.");
        return;
      }

      router.push("/patient/dashboard");
    } catch (err) {
      console.error(err);
      setError("Unable to create your account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fffaf5]">

      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-10">

        <div className="w-full max-w-lg">

          {/* Logo */}
          <div className="mb-8 text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-500 text-2xl text-white shadow-lg shadow-teal-100">
              🩺
            </div>

            <h1 className="mt-4 text-2xl font-bold text-slate-900">
              CareFlow
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              AI-powered healthcare platform
            </p>

          </div>

          {/* Card */}
          <div className="rounded-3xl border border-teal-100 bg-white p-6 shadow-xl shadow-teal-100/40 md:p-8">

            <div>
              <p className="text-sm font-semibold text-teal-500">
                Get started
              </p>

              <h2 className="mt-2 text-3xl font-bold">
                Create your account
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Join CareFlow and access intelligent healthcare
                tools.
              </p>
            </div>

            {error && (
              <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                ⚠️ {error}
              </div>
            )}

            <form onSubmit={handleSignup} className="mt-7 space-y-5">

              {/* Name */}
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Full name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="mt-2 w-full rounded-xl border border-teal-100 px-4 py-3 outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-100"
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Email address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-teal-100 px-4 py-3 outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-100"
                />
              </div>

              {/* Password */}
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Password
                </label>

                <div className="relative mt-2">

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full rounded-xl border border-teal-100 px-4 py-3 pr-16 outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-400 hover:text-teal-500"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>
              </div>

              {/* Confirm */}
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Confirm password
                </label>

                <input
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  className="mt-2 w-full rounded-xl border border-teal-100 px-4 py-3 outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-100"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-teal-500 px-5 py-3.5 font-semibold text-white shadow-lg shadow-teal-100 transition hover:bg-teal-600 disabled:opacity-60"
              >
                {loading
                  ? "Creating account..."
                  : "Create account"}
              </button>

            </form>

            <p className="mt-5 text-center text-sm text-slate-500">Are you a medical professional? <Link href="/doctor-application" className="font-semibold text-teal-500 hover:text-teal-600">Apply for doctor access</Link></p>

            <p className="mt-7 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-teal-500 hover:text-teal-600"
              >
                Sign in
              </Link>
            </p>

          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            Your information is kept secure and private.
          </p>

        </div>

      </div>
    </main>
  );
}
