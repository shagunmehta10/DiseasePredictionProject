import { getSession } from "@/lib/auth/session";
import { NextResponse } from "next/server";

const ML_SERVICE_URL = process.env.ML_SERVICE_URL?.replace(/\/+$/, "");

export async function GET() {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  if (!ML_SERVICE_URL) {
    return NextResponse.json(
      { error: "ML_SERVICE_URL is not configured on the frontend deployment." },
      { status: 503 }
    );
  }

  try {
    const response = await fetch(`${ML_SERVICE_URL}/symptoms`, {
      method: "GET",
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      console.error("ML symptoms service returned:", response.status);
      return NextResponse.json(
        { error: "The ML service could not load the symptom list." },
        { status: response.status >= 500 ? 502 : response.status }
      );
    }

    const data: unknown = await response.json();
    if (
      !data ||
      typeof data !== "object" ||
      !Array.isArray((data as { symptoms?: unknown }).symptoms) ||
      !(data as { symptoms: unknown[] }).symptoms.every(
        (symptom) => typeof symptom === "string"
      )
    ) {
      console.error("ML symptoms service returned an invalid payload.");
      return NextResponse.json(
        { error: "The ML service returned an invalid symptom list." },
        { status: 502 }
      );
    }

    return NextResponse.json(data, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Symptoms API Error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error && error.name === "TimeoutError"
            ? "The ML service timed out while loading symptoms."
            : "Unable to connect to the ML service.",
      },
      { status: 502 }
    );
  }
}
