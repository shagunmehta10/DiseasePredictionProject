import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth/session";
import client from "@/lib/mongodb";

const db = client.db("prediction_platform");
async function isReviewer() {
  const session = await getSession();
  const configured = (process.env.DOCTOR_ADMIN_EMAILS || "").split(",").map(value => value.trim().toLowerCase()).filter(Boolean);
  return session?.user && configured.includes(session.user.email.toLowerCase()) ? session : null;
}

export async function GET() {
  const reviewer = await isReviewer();
  if (!reviewer) return NextResponse.json({ error: "Administrator access required." }, { status: 403 });
  const applications = await db.collection("doctor_applications").find(
    { status: "pending" },
    { projection: { _id: 0, userId: 1, userEmail: 1, name: 1, specialization: 1, experience: 1, phone: 1, licenseNumber: 1, createdAt: 1 } }
  ).sort({ createdAt: 1 }).toArray();
  return NextResponse.json({ applications });
}

export async function PATCH(request: Request) {
  const reviewer = await isReviewer();
  if (!reviewer) return NextResponse.json({ error: "Administrator access required." }, { status: 403 });
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid review." }, { status: 400 });
    const value = body as Record<string, unknown>;
    const userId = typeof value.userId === "string" ? value.userId : "";
    const decision = value.decision;
    if (!userId || (decision !== "approve" && decision !== "reject")) return NextResponse.json({ error: "Select a valid application and decision." }, { status: 400 });
    const application = await db.collection("doctor_applications").findOne({ userId, status: "pending" });
    if (!application || typeof application.userEmail !== "string") return NextResponse.json({ error: "Pending application not found." }, { status: 404 });
    if (decision === "approve") {
      const userUpdate = await db.collection("user").updateOne(
        { email: application.userEmail },
        { $set: { role: "doctor", updatedAt: new Date() } }
      );
      if (!userUpdate.matchedCount) return NextResponse.json({ error: "Applicant account was not found." }, { status: 404 });
      await db.collection("doctor_profiles").updateOne(
        { userId },
        { $set: {
          userId, doctorId: crypto.randomUUID(), name: application.name,
          specialization: application.specialization, experience: application.experience,
          phone: application.phone || "", licenseNumber: application.licenseNumber,
          verified: true, availability: [], updatedAt: new Date()
        }, $setOnInsert: { createdAt: new Date() } },
        { upsert: true }
      );
    }
    await db.collection("doctor_applications").updateOne(
      { userId, status: "pending" },
      { $set: { status: decision === "approve" ? "approved" : "rejected", reviewedBy: reviewer.user.email, reviewedAt: new Date() } }
    );
    return NextResponse.json({ success: true, status: decision === "approve" ? "approved" : "rejected" });
  } catch {
    return NextResponse.json({ error: "Unable to review doctor application." }, { status: 500 });
  }
}
