import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import PredictionClient from "./prediction-client";

export default async function PredictionPage() {
  const session = await getSession();
  if (!session?.user) redirect("/login");
  return <PredictionClient />;
}
