import { NextResponse } from "next/server";
import { hasRole } from "@/lib/auth/session";
import client from "@/lib/mongodb";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await hasRole("patient");
  if (!session?.user) return NextResponse.json({ error: "Patient access required." }, { status: 403 });
  const { id } = await params;
  const doctor = await client.db("prediction_platform").collection("doctor_profiles").findOne(
    { doctorId: id, verified: true, availability: { $exists: true, $ne: [] } },
    { projection: { _id: 0, userId: 0, licenseNumber: 0 } }
  );
  if (!doctor) return NextResponse.json({ error: "Verified doctor not found." }, { status: 404 });
  return NextResponse.json({ doctor });
}
