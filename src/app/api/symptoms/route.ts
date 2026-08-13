import { NextResponse } from "next/server";

const ML_SERVICE_URL =
  process.env.ML_SERVICE_URL || "http://127.0.0.1:8000";

export async function GET() {
  try {
    const response = await fetch(`${ML_SERVICE_URL}/symptoms`, {
      method: "GET",
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to load symptoms from ML service" },
        { status: response.status }
      );
    }

    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error("Symptoms API Error:", error);

    return NextResponse.json(
      { error: "Unable to connect to ML service" },
      { status: 500 }
    );
  }
}