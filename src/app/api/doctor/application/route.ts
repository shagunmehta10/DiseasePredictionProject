import { NextResponse } from "next/server";
import { getSession, hasRole } from "@/lib/auth/session";
import client from "@/lib/mongodb";

const db = client.db("prediction_platform");

export async function POST(request: Request) {
  const session = await hasRole("patient");
  if (!session?.user) return NextResponse.json({ error: "Sign in with a patient account first." }, { status: 403 });
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid application." }, { status: 400 });
    const value = body as Record<string, unknown>;
    const name = typeof value.name === "string" ? value.name.trim() : "";
    const specialization = typeof value.specialization === "string" ? value.specialization.trim() : "";
    const experience = Number(value.experience);
    const licenseNumber = typeof value.licenseNumber === "string" ? value.licenseNumber.trim() : "";
    const phone = typeof value.phone === "string" ? value.phone.trim() : "";
    if (name.length < 3 || name.length > 100 || specialization.length < 3 || specialization.length > 80 ||
      !Number.isInteger(experience) || experience < 0 || experience > 70 ||
      licenseNumber.length < 4 || licenseNumber.length > 80 ||
      (phone && !/^\+?[0-9 ()-]{7,20}$/.test(phone))) {
      return NextResponse.json({ error: "Please provide valid professional details." }, { status: 400 });
    }
    const now = new Date();
    const userEmail = session.user.email;
    await db.collection("doctor_applications").updateOne(
      { userId: session.user.id, status: "pending" },
      { $set: { userId: session.user.id, userEmail, name, specialization, experience, licenseNumber, phone, status: "pending", updatedAt: now }, $setOnInsert: { createdAt: now } },
      { upsert: true }
    );
    return NextResponse.json({ message: "Application submitted for administrator verification." }, { status: 202 });
  } catch {
    return NextResponse.json({ error: "Unable to submit doctor application." }, { status: 400 });
  }
}
