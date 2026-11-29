import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function hasRole(expectedRole: "patient" | "doctor") {
  const session = await getSession();
  if (!session?.user) return null;
  const role = (session.user as typeof session.user & { role?: string }).role;
  // Accounts created before role metadata was introduced are treated as patients.
  // Doctor access is granted only by an explicit trusted approval.
  return (role ?? "patient") === expectedRole ? session : null;
}
