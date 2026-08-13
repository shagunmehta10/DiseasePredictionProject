import clientPromise from "./mongodb";

/**
 * Database Service: Handles all MongoDB interactions for predictions
 */
export async function savePrediction(userId: string, inputData: any, predictionResult: any) {
  // Wait for the MongoDB connection to be established
  const client = await clientPromise;
  const db = client.db("prediction_platform");
  const collection = db.collection("predictions");

  // Create the record
  const document = {
    userId,
    inputData,
    predictionResult,
    createdAt: new Date(),
  };

  // Insert into MongoDB
  const result = await collection.insertOne(document);
  return result;
}
