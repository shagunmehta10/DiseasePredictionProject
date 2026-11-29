import { getSession } from "@/lib/auth/session";
import { NextResponse } from "next/server";

const ML_SERVICE_URL = process.env.ML_SERVICE_URL?.replace(/\/+$/, "");
const ML_API_KEY = process.env.ML_API_KEY;

export async function POST(req: Request) {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  if (!ML_SERVICE_URL || !ML_API_KEY) {
    console.error("ML_SERVICE_URL or ML_API_KEY is missing from the frontend environment.");
    return NextResponse.json(
      { error: "The prediction service is not configured. Please contact the site administrator." },
      { status: 503 }
    );
  }

  try {
    const body: unknown = await req.json();
    if (
      !body || typeof body !== "object" ||
      !Number.isInteger((body as { age?: unknown }).age) ||
      (body as { age: number }).age < 0 ||
      (body as { age: number }).age > 120 ||
      !Array.isArray((body as { symptoms?: unknown }).symptoms) ||
      (body as { symptoms: unknown[] }).symptoms.length < 1 ||
      (body as { symptoms: unknown[] }).symptoms.length > 30 ||
      !(body as { symptoms: unknown[] }).symptoms.every(
        (item) => typeof item === "string" && item.length <= 80
      )
    ) {
      return NextResponse.json({ error: "Invalid age or symptoms." }, { status: 400 });
    }

    const response = await fetch(`${ML_SERVICE_URL}/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ML_API_KEY}`,
      },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(30000),
    });

    const contentType = response.headers.get("content-type") || "";
    const data = contentType.includes("application/json")
      ? await response.json()
      : null;

    if (!response.ok) {
      console.error("ML prediction service returned:", response.status);
      return NextResponse.json(
        { error: data?.detail || data?.error || "The prediction service rejected the request." },
        { status: response.status >= 500 ? 502 : response.status }
      );
    }

    if (
      !data ||
      typeof data.disease !== "string" ||
      typeof data.confidence !== "number" ||
      !Number.isFinite(data.confidence) ||
      data.confidence < 0 ||
      data.confidence > 1
    ) {
      console.error("ML prediction service returned an invalid payload.");
      return NextResponse.json(
        { error: "The prediction service returned an invalid result." },
        { status: 502 }
      );
    }

    return NextResponse.json(data, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Prediction API Error:", error);
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    return NextResponse.json(
      {
        error: timedOut
          ? "The prediction service took too long to respond. Please try again."
          : "Unable to connect to the prediction service.",
      },
      { status: 502 }
    );
  }
}
