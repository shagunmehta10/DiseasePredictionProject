"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Consultation,
} from "@/lib/medicalData";

export default function DoctorPatientsPage() {
  const router = useRouter();

  const [patients, setPatients] = useState<Consultation[]>([]);

  useEffect(() => {
    fetch("/api/consultations", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Unable to load patients.");
        const accepted = (data.consultations || []).filter((item: Consultation) => item.status === "accepted");
        const uniquePatients = accepted.filter((item: Consultation, index: number, array: Consultation[]) =>
          index === array.findIndex((patient) => patient.patientName === item.patientName && patient.patientPhone === item.patientPhone)
        );
        setPatients(uniquePatients);
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-6xl">

        <button
          onClick={() => router.push("/doctor/dashboard")}
          className="mb-8 rounded-lg border px-4 py-2"
        >
          ← Doctor Dashboard
        </button>

        <div>
          <p className="text-sm font-medium text-primary">
            Doctor Portal
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            My Patients
          </h1>

          <p className="mt-2 text-muted-foreground">
            View patients who have booked accepted consultations.
          </p>
        </div>

        {/* Patient count */}
        <div className="mt-8 rounded-2xl border bg-card p-6">
          <p className="text-sm text-muted-foreground">
            Total Patients
          </p>

          <p className="mt-2 text-4xl font-bold">
            {patients.length}
          </p>
        </div>

        {/* Patients */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {patients.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed p-10 text-center">

              <div className="text-5xl">
                👥
              </div>

              <h2 className="mt-4 text-xl font-bold">
                No patients yet
              </h2>

              <p className="mt-2 text-muted-foreground">
                Patients will appear here after you accept their
                consultation requests.
              </p>

            </div>
          ) : (
            patients.map((patient) => (
              <div
                key={`${patient.patientName}-${patient.patientPhone}`}
                className="rounded-2xl border bg-card p-6 shadow-sm"
              >

                <div className="flex items-center gap-4">

                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-3xl">
                    👤
                  </div>

                  <div>
                    <h2 className="text-xl font-bold">
                      {patient.patientName}
                    </h2>

                    <p className="text-sm text-muted-foreground">
                      Patient
                    </p>
                  </div>

                </div>

                <div className="mt-6 space-y-3 text-sm">

                  <div className="rounded-lg border p-3">
                    <p className="text-muted-foreground">
                      Phone
                    </p>

                    <p className="mt-1 font-medium">
                      {patient.patientPhone}
                    </p>
                  </div>

                  <div className="rounded-lg border p-3">
                    <p className="text-muted-foreground">
                      Last Consultation
                    </p>

                    <p className="mt-1 font-medium">
                      {patient.date}
                    </p>
                  </div>

                  <div className="rounded-lg border p-3">
                    <p className="text-muted-foreground">
                      Reason
                    </p>

                    <p className="mt-1 font-medium">
                      {patient.reason}
                    </p>
                  </div>

                </div>

                <button
                  onClick={() =>
                    alert(
                      `Patient: ${patient.patientName}\nPhone: ${patient.patientPhone}\nLast consultation: ${patient.date}\nReason: ${patient.reason}`
                    )
                  }
                  className="mt-6 w-full rounded-lg border px-4 py-3 font-medium"
                >
                  View Patient Details
                </button>

              </div>
            ))
          )}

        </div>

      </div>
    </main>
  );
}