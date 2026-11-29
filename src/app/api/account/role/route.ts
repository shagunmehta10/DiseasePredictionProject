import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth/session";

export async function GET() {
  const session = await getSession();
  if (!session?.user) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  const role = (session.user as typeof session.user & { role?: string }).role ?? "patient";
  return NextResponse.json({ role: role === "doctor" ? "doctor" : "patient" }, { headers: { "Cache-Control": "no-store" } });
}
