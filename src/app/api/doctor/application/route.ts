import { NextResponse } from "next/server";
import { hasRole } from "@/lib/auth/session";
import client from "@/lib/mongodb";

const db = client.db("prediction_platform");

export async function POST(request: Request) {
  const session = await hasRole("patient");
  if (!session?.user) return NextResponse.json({ error: "Please sign in first." }, { status: 401 });
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid details." }, { status: 400 });
    const value = body as Record<string, unknown>;
    const name = typeof value.name === "string" ? value.name.trim() : "";
    const specialization = typeof value.specialization === "string" ? value.specialization.trim() : "";
    const experience = Number(value.experience);
    const licenseNumber = typeof value.licenseNumber === "string" ? value.licenseNumber.trim() : "";
    const phone = typeof value.phone === "string" ? value.phone.trim() : "";
    if (name.length < 3 || name.length > 100 || specialization.length < 3 || specialization.length > 80 ||
      !Number.isInteger(experience) || experience < 0 || experience > 70 ||
      licenseNumber.length < 4 || licenseNumber.length > 80 ||
      (phone && !/^\\+?[0-9 ()-]{7,20}$/.test(phone))) {
      return NextResponse.json({ error: "Please provide valid professional details." }, { status: 400 });
    }
    const now = new Date();
    await db.collection("user").updateOne(
      { email: session.user.email },
      { $set: { role: "doctor", updatedAt: now } }
    );
    await db.collection("doctor_profiles").updateOne(
      { userId: session.user.id },
      { $set: {
        userId: session.user.id, doctorId: crypto.randomUUID(), name, specialization,
        experience, licenseNumber, phone, verified: true, availability: [], updatedAt: now
      }, $setOnInsert: { createdAt: now } },
      { upsert: true }
    );
    return NextResponse.json({ success: true, message: "Doctor profile created. You can now set your availability." });
  } catch {
    return NextResponse.json({ error: "Unable to create doctor profile." }, { status: 400 });
  }
}
