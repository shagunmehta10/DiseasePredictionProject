"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Consultation } from "@/lib/medicalData";

export default function PatientDashboardPage() {
  const router = useRouter();

  const [patient, setPatient] = useState<any>(null);
  const [consultations, setConsultations] = useState<Consultation[]>([]);

  useEffect(() => {
    const profile = localStorage.getItem("patientProfile");

    if (profile) {
      setPatient(JSON.parse(profile));
    }

    const stored = localStorage.getItem("consultations");

    if (stored) {
      setConsultations(JSON.parse(stored));
    }
  }, []);

  const upcoming = consultations.filter(
    (item) =>
      item.patientName === patient?.name &&
      (item.status === "pending" || item.status === "accepted")
  );

  const handleLogout = () => {
    localStorage.removeItem("patientProfile");
    router.push("/role");
  };

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="rounded-3xl bg-primary p-8 text-primary-foreground shadow-lg">
          <p className="text-sm opacity-80">
            Patient Dashboard
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            Hello{patient?.name ? `, ${patient.name}` : ""} 👋
          </h1>

          <p className="mt-3 opacity-80">
            Manage your health, consultations and doctor appointments.
          </p>
        </div>

        {/* Main Actions */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">

          {/* Find Doctor */}
          <button
            type="button"
            onClick={() => router.push("/patient/doctors")}
            className="rounded-2xl border bg-card p-7 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="text-4xl">🩺</div>

            <h2 className="mt-5 text-xl font-bold">
              Find a Doctor
            </h2>

            <p className="mt-2 text-muted-foreground">
              Search doctors, view their profiles and book a consultation.
            </p>

            <div className="mt-5 font-medium text-primary">
              Find Doctors →
            </div>
          </button>

          {/* Disease Prediction */}
          <button
            type="button"
            onClick={() => router.push("/prediction")}
            className="rounded-2xl border bg-card p-7 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="text-4xl">🤖</div>

            <h2 className="mt-5 text-xl font-bold">
              Disease Prediction
            </h2>

            <p className="mt-2 text-muted-foreground">
              Analyze your symptoms using the AI disease prediction system.
            </p>

            <div className="mt-5 font-medium text-primary">
              Start Prediction →
            </div>
          </button>

          {/* Consultations */}
          <button
            type="button"
            onClick={() => router.push("/patient/consultations")}
            className="rounded-2xl border bg-card p-7 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="text-4xl">📅</div>

            <h2 className="mt-5 text-xl font-bold">
              My Consultations
            </h2>

            <p className="mt-2 text-muted-foreground">
              View, manage and cancel your doctor appointments.
            </p>

            <div className="mt-5 font-medium text-primary">
              View Consultations →
            </div>
          </button>

        </div>

        {/* Patient Information */}
        <div className="mt-10 rounded-2xl border bg-card p-7 shadow-sm">

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold">
                My Health Profile
              </h2>

              <p className="mt-1 text-muted-foreground">
                Your basic patient information.
              </p>
            </div>

            <button
              type="button"
              onClick={() => router.push("/patient/profile")}
              className="rounded-lg border px-4 py-2"
            >
              Edit Profile
            </button>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-4">

            <div className="rounded-xl border p-4">
              <p className="text-sm text-muted-foreground">
                Name
              </p>

              <p className="mt-1 font-bold">
                {patient?.name || "Not added"}
              </p>
            </div>

            <div className="rounded-xl border p-4">
              <p className="text-sm text-muted-foreground">
                Age
              </p>

              <p className="mt-1 font-bold">
                {patient?.age || "Not added"}
              </p>
            </div>

            <div className="rounded-xl border p-4">
              <p className="text-sm text-muted-foreground">
                Gender
              </p>

              <p className="mt-1 font-bold">
                {patient?.gender || "Not added"}
              </p>
            </div>

            <div className="rounded-xl border p-4">
              <p className="text-sm text-muted-foreground">
                Phone
              </p>

              <p className="mt-1 font-bold">
                {patient?.phone || "Not added"}
              </p>
            </div>

          </div>
        </div>

        {/* Upcoming Consultations */}
        <div className="mt-10 rounded-2xl border bg-card p-7 shadow-sm">

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

            <div>
              <h2 className="text-2xl font-bold">
                Upcoming Consultations
              </h2>

              <p className="mt-1 text-muted-foreground">
                Your scheduled doctor appointments.
              </p>
            </div>

            <button
              type="button"
              onClick={() => router.push("/patient/consultations")}
              className="rounded-lg border px-4 py-2"
            >
              View All
            </button>

          </div>

          {upcoming.length === 0 ? (

            <div className="mt-6 rounded-xl border border-dashed p-8 text-center">

              <div className="text-4xl">
                📅
              </div>

              <h3 className="mt-3 font-semibold">
                No upcoming consultations
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Find a doctor and book your first consultation.
              </p>

              <button
                type="button"
                onClick={() => router.push("/patient/doctors")}
                className="mt-5 rounded-lg bg-primary px-5 py-2 font-medium text-primary-foreground"
              >
                Find a Doctor
              </button>

            </div>

          ) : (

            <div className="mt-6 grid gap-4">

              {upcoming.slice(0, 3).map((item) => (

                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border p-5 md:flex-row md:items-center"
                >

                  <div>
                    <h3 className="font-bold">
                      {item.doctorName}
                    </h3>

                    <p className="mt-1 text-sm text-muted-foreground">
                      📅 {item.date} • 🕐 {item.time}
                    </p>

                    <p className="mt-2 text-sm">
                      {item.reason}
                    </p>
                  </div>

                  <span className="rounded-full border px-4 py-2 text-center text-sm capitalize">
                    {item.status}
                  </span>

                </div>

              ))}

            </div>

          )}

        </div>

        {/* Quick Navigation */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">

          <button
            type="button"
            onClick={() => router.push("/patient/profile")}
            className="rounded-xl border p-5 text-left transition hover:shadow-md"
          >
            <p className="font-bold">
              👤 Profile
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Manage your personal information.
            </p>
          </button>

          <button
            type="button"
            onClick={() => router.push("/patient/doctors")}
            className="rounded-xl border p-5 text-left transition hover:shadow-md"
          >
            <p className="font-bold">
              🩺 Doctors
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Browse available doctors.
            </p>
          </button>

          <button
            type="button"
            onClick={() => router.push("/patient/consultations")}
            className="rounded-xl border p-5 text-left transition hover:shadow-md"
          >
            <p className="font-bold">
              📅 Consultations
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Manage your appointments.
            </p>
          </button>

        </div>

        {/* Logout */}
        <button
          type="button"
          onClick={handleLogout}
          className="mt-8 rounded-lg border px-5 py-3"
        >
          ← Logout
        </button>

      </div>
    </main>
  );
}