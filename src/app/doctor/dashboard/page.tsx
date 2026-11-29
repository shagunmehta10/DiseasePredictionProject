"use client";

import { useRouter } from "next/navigation";
import LogoutButton from "@/components/logout-button";

export default function DoctorDashboardPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-background px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="text-sm font-medium text-primary">
            Doctor Dashboard
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            Welcome, Doctor
          </h1>

          <p className="mt-3 text-muted-foreground">
            Manage your profile, consultations, and patients from here.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <button
            onClick={() => router.push("/doctor/profile")}
            className="rounded-2xl border bg-card p-6 text-left shadow-sm hover:shadow-lg"
          >
            <h2 className="text-xl font-bold">My Profile</h2>
            <p className="mt-2 text-muted-foreground">
              View and update your professional profile.
            </p>
          </button>

          <button
            onClick={() => router.push("/doctor/consultations")}
            className="rounded-2xl border bg-card p-6 text-left shadow-sm hover:shadow-lg"
          >
            <h2 className="text-xl font-bold">Consultations</h2>
            <p className="mt-2 text-muted-foreground">
              View your upcoming and previous consultations.
            </p>
          </button>

          <button
            onClick={() => router.push("/doctor/patients")}
            className="rounded-2xl border bg-card p-6 text-left shadow-sm hover:shadow-lg"
          >
            <h2 className="text-xl font-bold">My Patients</h2>
            <p className="mt-2 text-muted-foreground">
              View patients who have booked consultations.
            </p>
          </button>
        </div>
        <LogoutButton />
      </div>
    </main>
  );
}