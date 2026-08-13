import { NextResponse } from "next/server";

const ML_SERVICE_URL =
  process.env.ML_SERVICE_URL || "http://127.0.0.1:8000";

const ML_API_KEY =
  process.env.ML_API_KEY || "super-secret-ml-key";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const response = await fetch(`${ML_SERVICE_URL}/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ML_API_KEY}`,
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data?.detail || "Prediction failed" },
        { status: response.status }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Prediction API Error:", error);

    return NextResponse.json(
      { error: "Unable to connect to ML service" },
      { status: 500 }
    );
  }
}