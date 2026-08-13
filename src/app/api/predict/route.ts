import { NextResponse } from "next/server";
import { savePrediction } from "@/lib/db-service";

/**
 * Backend API Route: Acts as a secure middleman between Frontend and ML Service
 */
export async function POST(req: Request) {
  try {
    // 1. Get data from Frontend
    const body = await req.json();
    
    // 2. Send data securely to FastAPI ML Microservice
    const mlResponse = await fetch("http://localhost:8000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Pass the Shared API Key for Authentication
        "Authorization": `Bearer super-secret-ml-key`, 
      },
      body: JSON.stringify(body),
    });

    if (!mlResponse.ok) {
      throw new Error(`ML Service Error: ${mlResponse.statusText}`);
    }

    const predictionData = await mlResponse.json();

    // 3. Save result to MongoDB Database
    // Note: 'mock-user-123' should be replaced with actual user ID from NextAuth later
    await savePrediction("mock-user-123", body, predictionData);

    // 4. Return result back to Frontend
    return NextResponse.json(predictionData);
    
  } catch (error: any) {
    console.error("Prediction API Error:", error);
    return NextResponse.json(
      { error: "Failed to process prediction" },
      { status: 500 }
    );
  }
}
