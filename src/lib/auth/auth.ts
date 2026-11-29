import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import client from "@/lib/mongodb";

export const auth = betterAuth({
  // MongoDB connects lazily when the adapter performs its first operation.
  // Do not await client.connect() while this module is being imported.
  database: mongodbAdapter(client.db("prediction_platform")),

  user: {
    additionalFields: {
      // New accounts are patients by default. This field cannot be set by signup clients.
      role: { type: "string", required: false, defaultValue: "patient", input: false },
    },
  },

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },

  secret: process.env.BETTER_AUTH_SECRET!,

  trustedOrigins: [
    "http://localhost:3000",
    "https://disease-prediction-project-nu.vercel.app",
  ],
});
