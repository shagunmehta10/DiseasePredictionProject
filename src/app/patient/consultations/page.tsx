"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Consultation,
  getConsultations,
  saveConsultations,
} from "@/lib/medicalData";

export default function PatientConsultationsPage() {
  const router = useRouter();

  const [items, setItems] = useState<Consultation[]>([]);
  const [patientName, setPatientName] = useState("");

  useEffect(() => {
    const profile = localStorage.getItem("patientProfile");

    if (profile) {
      const patient = JSON.parse(profile);
      setPatientName(patient.name);
    }

    setItems(getConsultations());
  }, []);

  const myBookings = items.filter(
    (item) => item.patientName === patientName
  );

  const cancelBooking = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this consultation?"
    );

    if (!confirmed) return;

    const updated = items.map((item) =>
      item.id === id
        ? { ...item, status: "cancelled" as const }
        : item
    );

    saveConsultations(updated);
    setItems(updated);
  };

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-5xl">

        <button
          onClick={() => router.push("/patient/dashboard")}
          className="mb-8 rounded-lg border px-4 py-2"
        >
          ← Dashboard
        </button>

        <div>
          <p className="text-sm font-medium text-primary">
            Patient Portal
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            My Consultations
          </h1>

          <p className="mt-2 text-muted-foreground">
            View and manage your doctor appointments.
          </p>
        </div>

        <div className="mt-8 grid gap-5">

          {myBookings.length === 0 ? (
            <div className="rounded-2xl border border-dashed p-10 text-center">

              <div className="text-5xl">
                📅
              </div>

              <h2 className="mt-4 text-xl font-bold">
                No consultations yet
              </h2>

              <p className="mt-2 text-muted-foreground">
                Find a doctor and book your first consultation.
              </p>

              <button
                onClick={() =>
                  router.push("/patient/doctors")
                }
                className="mt-6 rounded-lg bg-primary px-5 py-3 font-medium text-primary-foreground"
              >
                Find a Doctor
              </button>

            </div>
          ) : (
            myBookings.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border bg-card p-6 shadow-sm"
              >

                <div className="flex flex-col justify-between gap-6 md:flex-row">

                  <div className="flex gap-4">

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-2xl">
                      🩺
                    </div>

                    <div>
                      <h2 className="text-xl font-bold">
                        {item.doctorName}
                      </h2>

                      <p className="mt-2 text-muted-foreground">
                        📅 {item.date}
                      </p>

                      <p className="mt-1 text-muted-foreground">
                        🕐 {item.time}
                      </p>

                      <p className="mt-4 text-sm">
                        <strong>Reason:</strong>{" "}
                        {item.reason}
                      </p>
                    </div>

                  </div>

                  <div className="flex min-w-[150px] flex-col gap-3">

                    <span className="rounded-full border px-4 py-2 text-center text-sm font-medium capitalize">
                      {item.status}
                    </span>

                    {(item.status === "pending" ||
                      item.status === "accepted") && (
                      <button
                        onClick={() =>
                          cancelBooking(item.id)
                        }
                        className="rounded-lg border px-4 py-2 text-sm hover:bg-muted"
                      >
                        Cancel Consultation
                      </button>
                    )}

                  </div>

                </div>

              </div>
            ))
          )}

        </div>
      </div>
    </main>
  );
}