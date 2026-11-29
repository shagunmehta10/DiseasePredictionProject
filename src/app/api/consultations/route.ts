import { NextResponse } from "next/server";
import { hasRole } from "@/lib/auth/session";
import client from "@/lib/mongodb";

const db = client.db("prediction_platform");

export async function GET() {
  const session = await hasRole("patient");
  if (session?.user) {
    const items = await db.collection("consultations").find(
      { patientUserId: session.user.id },
      { projection: { _id: 0, patientUserId: 0, doctorUserId: 0 } }
    ).sort({ createdAt: -1 }).toArray();
    return NextResponse.json({ consultations: items });
  }
  const doctorSession = await hasRole("doctor");
  if (doctorSession?.user) {
    const items = await db.collection("consultations").find(
      { doctorUserId: doctorSession.user.id },
      { projection: { _id: 0, patientUserId: 0, doctorUserId: 0 } }
    ).sort({ createdAt: -1 }).toArray();
    return NextResponse.json({ consultations: items });
  }
  return NextResponse.json({ error: "Forbidden." }, { status: 403 });
}

export async function POST(request: Request) {
  const session = await hasRole("patient");
  if (!session?.user) return NextResponse.json({ error: "Patient account required." }, { status: 403 });
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid booking." }, { status: 400 });
    const value = body as Record<string, unknown>;
    const doctorId = typeof value.doctorId === "string" ? value.doctorId : "";
    const date = typeof value.date === "string" ? value.date : "";
    const time = typeof value.time === "string" ? value.time : "";
    const reason = typeof value.reason === "string" ? value.reason.trim() : "";
    const doctor = await db.collection("doctor_profiles").findOne({ doctorId, verified: true });
    if (!doctor || typeof doctor.userId !== "string") {
      return NextResponse.json({ error: "This doctor is not currently accepting online bookings." }, { status: 409 });
    }
    const parsedDate = new Date(date + "T00:00:00.000Z");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== date ||
      date < new Date().toISOString().slice(0, 10) ||
      !Array.isArray(doctor.availability) || !doctor.availability.includes(time) ||
      reason.length < 5 || reason.length > 2000) {
      return NextResponse.json({ error: "Please provide a valid date, time and consultation reason." }, { status: 400 });
    }
    const profile = await db.collection("patient_profiles").findOne({ userId: session.user.id });
    if (!profile) return NextResponse.json({ error: "Complete your patient profile before booking." }, { status: 409 });
    const now = new Date();
    const item = {
      id: crypto.randomUUID(), doctorId, doctorUserId: doctor.userId,
      doctorName: doctor.name, patientUserId: session.user.id,
      patientName: profile.name, patientPhone: profile.phone,
      date, time, reason, status: "pending", createdAt: now.toISOString()
    };
    await db.collection("consultations").insertOne(item);
    return NextResponse.json({ consultation: { ...item, patientUserId: undefined, doctorUserId: undefined } }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to create consultation." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid update." }, { status: 400 });
  const value = body as Record<string, unknown>;
  const id = typeof value.id === "string" ? value.id : "";
  const status = value.status;
  if (!id) return NextResponse.json({ error: "Consultation ID is required." }, { status: 400 });

  const doctorSession = await hasRole("doctor");
  if (doctorSession?.user && (status === "accepted" || status === "rejected")) {
    const result = await db.collection("consultations").updateOne(
      { id, doctorUserId: doctorSession.user.id, status: "pending" },
      { $set: { status, updatedAt: new Date() } }
    );
    return result.modifiedCount ? NextResponse.json({ success: true }) :
      NextResponse.json({ error: "Consultation not found or no longer pending." }, { status: 404 });
  }

  const patientSession = await hasRole("patient");
  if (patientSession?.user && status === "cancelled") {
    const result = await db.collection("consultations").updateOne(
      { id, patientUserId: patientSession.user.id, status: { $in: ["pending", "accepted"] } },
      { $set: { status, updatedAt: new Date() } }
    );
    return result.modifiedCount ? NextResponse.json({ success: true }) :
      NextResponse.json({ error: "Consultation not found or cannot be cancelled." }, { status: 404 });
  }
  return NextResponse.json({ error: "Forbidden." }, { status: 403 });
}
