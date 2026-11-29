import { NextResponse } from "next/server";
import { hasRole } from "@/lib/auth/session";
import client from "@/lib/mongodb";

const db = client.db("prediction_platform");

export async function GET() {
  const session = await hasRole("doctor");
  if (!session?.user) return NextResponse.json({ error: "Doctor access required." }, { status: 403 });
  const profile = await db.collection("doctor_profiles").findOne(
    { userId: session.user.id, verified: true },
    { projection: { _id: 0, userId: 0, licenseNumber: 0 } }
  );
  if (!profile) return NextResponse.json({ error: "Your professional profile is awaiting administrator verification." }, { status: 404 });
  return NextResponse.json({ profile });
}

export async function PUT(request: Request) {
  const session = await hasRole("doctor");
  if (!session?.user) return NextResponse.json({ error: "Doctor access required." }, { status: 403 });
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid profile." }, { status: 400 });
    const value = body as Record<string, unknown>;
    const name = typeof value.name === "string" ? value.name.trim() : "";
    const specialization = typeof value.specialization === "string" ? value.specialization.trim() : "";
    const experience = Number(value.experience);
    const phone = typeof value.phone === "string" ? value.phone.trim() : "";
    const availability = Array.isArray(value.availability) ? value.availability.filter((slot): slot is string => typeof slot === "string").map(slot => slot.trim()) : [];
    if (name.length < 3 || name.length > 100 || specialization.length < 3 || specialization.length > 80 ||
      !Number.isInteger(experience) || experience < 0 || experience > 70 ||
      (phone && !/^\\+?[0-9 ()-]{7,20}$/.test(phone)) || availability.length > 20 || availability.some(slot => slot.length < 2 || slot.length > 40)) {
      return NextResponse.json({ error: "Please provide valid professional details." }, { status: 400 });
    }
    const result = await db.collection("doctor_profiles").updateOne(
      { userId: session.user.id, verified: true },
      { $set: { name, specialization, experience, phone, availability, updatedAt: new Date() } }
    );
    if (!result.matchedCount) return NextResponse.json({ error: "Verified doctor profile not found." }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Unable to update professional profile." }, { status: 400 });
  }
}
