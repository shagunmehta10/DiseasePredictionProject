"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function LogoutButton() {
  const router = useRouter();
  const handleLogout = async () => {
    await authClient.signOut();
    router.replace("/login");
    router.refresh();
  };
  return <button type="button" onClick={handleLogout} className="mt-8 rounded-lg border px-5 py-3">Logout</button>;
}
