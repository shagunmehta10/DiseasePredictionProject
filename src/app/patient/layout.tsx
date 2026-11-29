import { redirect } from "next/navigation";
import { hasRole } from "@/lib/auth/session";

export default async function PatientLayout({ children }: { children: React.ReactNode }) {
  const session = await hasRole("patient");
  if (!session) redirect("/login");
  return children;
}
