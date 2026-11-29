"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Consultation,
} from "@/lib/medicalData";

export default function DoctorConsultationsPage() {
  const router = useRouter();

  const [consultations, setConsultations] = useState<Consultation[]>([]);

  useEffect(() => {
    fetch("/api/consultations", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Unable to load consultations.");
        setConsultations(data.consultations || []);
      })
      .catch((error) => console.error(error));
  }, []);

  const updateStatus = (
    id: string,
    status: "accepted" | "rejected"
  ) => {
    fetch("/api/consultations", {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    }).then(async (response) => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to update consultation.");
      setConsultations((current) => current.map((item) => item.id === id ? { ...item, status } : item));
    }).catch((error) => alert(error.message));
  };

  const pending = consultations.filter(
    (item) => item.status === "pending"
  );

  const accepted = consultations.filter(
    (item) => item.status === "accepted"
  );

  const completed = consultations.filter(
    (item) =>
      item.status === "rejected" ||
      item.status === "cancelled"
  );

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
            Consultations
          </h1>

          <p className="mt-2 text-muted-foreground">
            Manage patient consultation requests and appointments.
          </p>
        </div>

        {/* Statistics */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">

          <div className="rounded-2xl border bg-card p-6">
            <p className="text-sm text-muted-foreground">
              Pending Requests
            </p>

            <p className="mt-2 text-3xl font-bold">
              {pending.length}
            </p>
          </div>

          <div className="rounded-2xl border bg-card p-6">
            <p className="text-sm text-muted-foreground">
              Accepted
            </p>

            <p className="mt-2 text-3xl font-bold">
              {accepted.length}
            </p>
          </div>

          <div className="rounded-2xl border bg-card p-6">
            <p className="text-sm text-muted-foreground">
              Other
            </p>

            <p className="mt-2 text-3xl font-bold">
              {completed.length}
            </p>
          </div>

        </div>

        {/* Pending */}
        <section className="mt-10">

          <h2 className="text-2xl font-bold">
            Pending Requests
          </h2>

          <div className="mt-5 grid gap-4">

            {pending.length === 0 ? (
              <div className="rounded-2xl border border-dashed p-8 text-center text-muted-foreground">
                No pending consultation requests.
              </div>
            ) : (
              pending.map((item) => (
                <ConsultationCard
                  key={item.id}
                  consultation={item}
                  onAccept={() =>
                    updateStatus(item.id, "accepted")
                  }
                  onReject={() =>
                    updateStatus(item.id, "rejected")
                  }
                />
              ))
            )}

          </div>

        </section>

        {/* Accepted */}
        <section className="mt-10">

          <h2 className="text-2xl font-bold">
            Accepted Consultations
          </h2>

          <div className="mt-5 grid gap-4">

            {accepted.length === 0 ? (
              <div className="rounded-2xl border border-dashed p-8 text-center text-muted-foreground">
                No accepted consultations.
              </div>
            ) : (
              accepted.map((item) => (
                <ConsultationCard
                  key={item.id}
                  consultation={item}
                />
              ))
            )}

          </div>

        </section>

      </div>
    </main>
  );
}

function ConsultationCard({
  consultation,
  onAccept,
  onReject,
}: {
  consultation: Consultation;
  onAccept?: () => void;
  onReject?: () => void;
}) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">

      <div className="flex flex-col justify-between gap-6 md:flex-row">

        <div className="flex gap-4">

          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-2xl">
            👤
          </div>

          <div>

            <h3 className="text-xl font-bold">
              {consultation.patientName}
            </h3>

            <p className="mt-1 text-sm text-muted-foreground">
              📞 {consultation.patientPhone}
            </p>

            <div className="mt-4 space-y-1 text-sm">
              <p>
                <strong>Date:</strong>{" "}
                {consultation.date}
              </p>

              <p>
                <strong>Time:</strong>{" "}
                {consultation.time}
              </p>

              <p>
                <strong>Reason:</strong>{" "}
                {consultation.reason}
              </p>
            </div>

          </div>

        </div>

        <div className="flex flex-col gap-3 md:min-w-[170px]">

          <span className="rounded-full border px-4 py-2 text-center text-sm font-medium capitalize">
            {consultation.status}
          </span>

          {onAccept && onReject && (
            <>
              <button
                onClick={onAccept}
                className="rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground"
              >
                Accept
              </button>

              <button
                onClick={onReject}
                className="rounded-lg border px-4 py-2 font-medium"
              >
                Reject
              </button>
            </>
          )}

        </div>

      </div>

    </div>
  );
}