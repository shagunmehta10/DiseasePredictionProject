import { redirect } from "next/navigation";
import { hasRole } from "@/lib/auth/session";

export default async function DoctorLayout({ children }: { children: React.ReactNode }) {
  const session = await hasRole("doctor");
  if (!session) redirect("/login");
  return children;
}
