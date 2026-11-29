"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const { error: authError } = await authClient.signIn.email({
        email,
        password,
        rememberMe: true,
      });

      if (authError) {
        setError(authError.message || "Invalid email or password.");
        return;
      }

      const roleResponse = await fetch("/api/account/role", { cache: "no-store" });
      const roleData = await roleResponse.json();
      router.push(roleResponse.ok && roleData.role === "doctor" ? "/doctor/dashboard" : "/patient/dashboard");
    } catch (err) {
      console.error(err);
      setError("Unable to login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fffaf5]">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Left Side */}
        <div className="hidden bg-gradient-to-br from-teal-500 via-teal-400 to-amber-300 p-12 text-white lg:flex lg:flex-col lg:justify-between">

          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-2xl backdrop-blur">
                🩺
              </div>

              <div>
                <h1 className="text-xl font-bold">
                  CareFlow
                </h1>

                <p className="text-sm text-teal-50">
                  AI Health Platform
                </p>
              </div>
            </div>

            <div className="mt-24 max-w-lg">
              <p className="text-sm font-semibold uppercase tracking-wider text-teal-100">
                Welcome back
              </p>

              <h2 className="mt-4 text-5xl font-bold leading-tight">
                Your health journey starts here.
              </h2>

              <p className="mt-6 text-lg leading-8 text-teal-50">
                Access your personalized healthcare dashboard,
                analyze symptoms and connect with healthcare
                professionals.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">
            <p className="text-sm leading-6 text-teal-50">
              Your health information should always be reviewed by
              a qualified healthcare professional.
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="mb-10 flex items-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500 text-xl text-white">
                🩺
              </div>

              <div>
                <p className="font-bold">
                  CareFlow
                </p>

                <p className="text-xs text-slate-500">
                  AI Health Platform
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-teal-500">
                Welcome back
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                Sign in to your account
              </h2>

              <p className="mt-3 text-sm text-slate-500">
                Enter your details to access your healthcare dashboard.
              </p>
            </div>

            {error && (
              <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                ⚠️ {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-8 space-y-5">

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
                  className="mt-2 w-full rounded-xl border border-teal-100 bg-white px-4 py-3 outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-100"
                />
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-slate-700">
                    Password
                  </label>

                  <Link
                    href="/forgot-password"
                    className="text-sm font-medium text-teal-500 hover:text-teal-600"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative mt-2">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-teal-100 bg-white px-4 py-3 pr-16 outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400 hover:text-teal-500"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Login */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-teal-500 px-5 py-3.5 font-semibold text-white shadow-lg shadow-teal-100 transition hover:bg-teal-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>

            </form>

            {/* Divider */}
            <div className="my-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs text-slate-400">
                OR
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* Signup */}
            <p className="text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                href="/signup"
                className="font-semibold text-teal-500 hover:text-teal-600"
              >
                Create an account
              </Link>
            </p>

            <p className="mt-8 text-center text-xs leading-5 text-slate-400">
              By continuing, you agree to our Terms of Service and
              Privacy Policy.
            </p>

          </div>
        </div>
      </div>
    </main>
  );
}
