"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function BookingConfirmationPage() {
  const router = useRouter();
  const [booking, setBooking] = useState<any>(null);

  useEffect(() => {
    const consultations = JSON.parse(
      localStorage.getItem("consultations") || "[]"
    );

    if (consultations.length > 0) {
      setBooking(consultations[consultations.length - 1]);
    }
  }, []);

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto flex min-h-[75vh] max-w-2xl items-center">
        <div className="w-full rounded-3xl border bg-card p-10 text-center shadow-lg">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-4xl">
            ✓
          </div>

          <h1 className="mt-6 text-3xl font-bold">
            Consultation Requested
          </h1>

          <p className="mt-3 text-muted-foreground">
            Your consultation request has been sent to the doctor.
          </p>

          {booking && (
            <div className="mt-8 rounded-2xl border p-6 text-left">

              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">
                  Doctor
                </span>

                <strong>
                  {booking.doctorName}
                </strong>
              </div>

              <div className="mt-4 flex justify-between gap-4">
                <span className="text-muted-foreground">
                  Date
                </span>

                <strong>
                  {booking.date}
                </strong>
              </div>

              <div className="mt-4 flex justify-between gap-4">
                <span className="text-muted-foreground">
                  Time
                </span>

                <strong>
                  {booking.time}
                </strong>
              </div>

              <div className="mt-4 flex justify-between gap-4">
                <span className="text-muted-foreground">
                  Status
                </span>

                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium capitalize">
                  {booking.status}
                </span>
              </div>

            </div>
          )}

          <button
            onClick={() =>
              router.push("/patient/consultations")
            }
            className="mt-8 w-full rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground"
          >
            View My Consultations
          </button>

          <button
            onClick={() =>
              router.push("/patient/dashboard")
            }
            className="mt-3 w-full rounded-lg border px-6 py-3"
          >
            Back to Dashboard
          </button>

        </div>
      </div>
    </main>
  );
}