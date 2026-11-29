"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function ResetPasswordPage() {
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setToken(params.get("token") || "");
    if (params.get("error")) setMessage("This reset link is invalid or expired. Request a new one.");
  }, []);

  async function submit(event: FormEvent) {
    event.preventDefault(); setMessage("");
    if (!token) return setMessage("Reset token is missing. Request a new reset link.");
    if (password.length < 8 || password.length > 128) return setMessage("Password must be between 8 and 128 characters.");
    if (password !== confirm) return setMessage("Passwords do not match.");
    setLoading(true);
    try {
      const { error } = await authClient.resetPassword({ newPassword: password, token });
      if (error) throw new Error(error.message || "Unable to reset password.");
      setMessage("Password updated. You can now sign in with your new password.");
      setPassword(""); setConfirm(""); setToken("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to reset password.");
    } finally { setLoading(false); }
  }

  return <main className="min-h-screen flex items-center justify-center px-6"><div className="w-full max-w-md rounded-2xl border bg-card p-8">
    <h1 className="text-3xl font-bold">Reset your password</h1>
    <p className="mt-2 text-muted-foreground">Choose a new password for your CareFlow account.</p>
    {message && <p role="status" className="mt-5 rounded-lg border p-3">{message}</p>}
    <form onSubmit={submit} className="mt-6 grid gap-4">
      <input type="password" required minLength={8} maxLength={128} value={password} onChange={e=>setPassword(e.target.value)} placeholder="New password" className="rounded-lg border p-3"/>
      <input type="password" required minLength={8} maxLength={128} value={confirm} onChange={e=>setConfirm(e.target.value)} placeholder="Confirm new password" className="rounded-lg border p-3"/>
      <button disabled={loading || !token} className="rounded-lg bg-primary p-3 font-semibold text-primary-foreground">{loading ? "Updating..." : "Update password"}</button>
    </form>
    <Link href="/login" className="mt-6 inline-block text-primary">Back to sign in</Link>
  </div></main>;
}
