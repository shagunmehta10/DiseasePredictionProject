import { NextResponse } from "next/server";
import { hasRole } from "@/lib/auth/session";
import client from "@/lib/mongodb";

export async function GET() {
  const session = await hasRole("patient");
  if (!session?.user) return NextResponse.json({ error: "Patient access required." }, { status: 403 });
  const doctors = await client.db("prediction_platform").collection("doctor_profiles").find(
    { verified: true, availability: { $exists: true, $ne: [] } },
    { projection: { _id: 0, userId: 0, licenseNumber: 0 } }
  ).sort({ name: 1 }).toArray();
  return NextResponse.json({ doctors });
}
