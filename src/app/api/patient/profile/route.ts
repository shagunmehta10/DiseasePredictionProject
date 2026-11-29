import { NextResponse } from "next/server";
import { getSession, hasRole } from "@/lib/auth/session";
import client from "@/lib/mongodb";

const db = client.db("prediction_platform");

export async function GET() {
  const session = await hasRole("patient");
  if (!session?.user) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  const profile = await db.collection("patient_profiles").findOne(
    { userId: session.user.id },
    { projection: { _id: 0, userId: 0 } }
  );
  return NextResponse.json({ profile });
}

export async function PUT(request: Request) {
  const session = await hasRole("patient");
  if (!session?.user) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid profile." }, { status: 400 });
    const value = body as Record<string, unknown>;
    const name = typeof value.name === "string" ? value.name.trim() : "";
    const age = Number(value.age);
    const phone = typeof value.phone === "string" ? value.phone.trim() : "";
    const gender = typeof value.gender === "string" ? value.gender : "";
    const history = typeof value.history === "string" ? value.history.trim() : "";
    if (name.length < 2 || name.length > 100 || !Number.isInteger(age) || age < 0 || age > 120 ||
      !/^\+?[0-9 ()-]{7,20}$/.test(phone) ||
      !["Female", "Male", "Other", "Prefer not to say"].includes(gender) || history.length > 5000) {
      return NextResponse.json({ error: "Please provide valid profile details." }, { status: 400 });
    }
    const now = new Date();
    await db.collection("patient_profiles").updateOne(
      { userId: session.user.id },
      { $set: { userId: session.user.id, name, age, phone, gender, history, updatedAt: now }, $setOnInsert: { createdAt: now } },
      { upsert: true }
    );
    return NextResponse.json({ profile: { name, age, phone, gender, history } });
  } catch {
    return NextResponse.json({ error: "Unable to save patient profile." }, { status: 400 });
  }
}
