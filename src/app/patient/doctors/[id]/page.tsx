"use client";

import { useParams, useRouter } from "next/navigation";
import { doctors } from "@/lib/medicalData";

export default function DoctorDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const doctor = doctors.find(
    (item) => item.id === params.id
  );

  if (!doctor) {
    return (
      <main className="min-h-screen bg-background p-10">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-bold">
            Doctor Not Found
          </h1>

          <p className="mt-3 text-muted-foreground">
            The doctor you are looking for does not exist.
          </p>

          <button
            onClick={() => router.push("/patient/doctors")}
            className="mt-6 rounded-lg bg-primary px-5 py-3 text-primary-foreground"
          >
            Back to Doctors
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-4xl">

        <button
          onClick={() => router.push("/patient/doctors")}
          className="mb-8 rounded-lg border px-4 py-2"
        >
          ← Back to Doctors
        </button>

        <div className="rounded-3xl border bg-card p-8 shadow-sm">

          {/* Doctor Header */}
          <div className="flex flex-col gap-6 md:flex-row md:items-center">

            <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-primary/10 text-5xl">
              🩺
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-4xl font-bold">
                  {doctor.name}
                </h1>

                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  Verified Doctor
                </span>
              </div>

              <p className="mt-2 text-lg font-medium text-primary">
                {doctor.specialization}
              </p>

              <p className="mt-2 text-muted-foreground">
                📍 {doctor.location}
              </p>
            </div>

          </div>

          {/* Statistics */}
          <div className="mt-10 grid gap-4 md:grid-cols-3">

            <div className="rounded-xl border p-5">
              <p className="text-sm text-muted-foreground">
                Experience
              </p>

              <p className="mt-2 text-xl font-bold">
                {doctor.experience}
              </p>
            </div>

            <div className="rounded-xl border p-5">
              <p className="text-sm text-muted-foreground">
                Patient Rating
              </p>

              <p className="mt-2 text-xl font-bold">
                ⭐ {doctor.rating}
              </p>
            </div>

            <div className="rounded-xl border p-5">
              <p className="text-sm text-muted-foreground">
                Consultation Fee
              </p>

              <p className="mt-2 text-xl font-bold">
                {doctor.fee}
              </p>
            </div>

          </div>

          {/* About */}
          <div className="mt-10">
            <h2 className="text-2xl font-bold">
              About the Doctor
            </h2>

            <p className="mt-3 leading-7 text-muted-foreground">
              {doctor.about}
            </p>
          </div>

          {/* Availability */}
          <div className="mt-10">
            <h2 className="text-2xl font-bold">
              Available Consultation Times
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Select a time after continuing to the booking page.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
              {doctor.availability.map((time) => (
                <div
                  key={time}
                  className="rounded-xl border p-4 text-center font-medium"
                >
                  🕐 {time}
                </div>
              ))}
            </div>
          </div>

          {/* Booking */}
          <div className="mt-10 rounded-2xl bg-primary/5 p-6">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

              <div>
                <p className="text-sm text-muted-foreground">
                  Consultation Fee
                </p>

                <p className="mt-1 text-3xl font-bold">
                  {doctor.fee}
                </p>
              </div>

              <button
                onClick={() =>
                  router.push(`/patient/booking/${doctor.id}`)
                }
                className="rounded-lg bg-primary px-8 py-4 font-semibold text-primary-foreground"
              >
                Book Consultation →
              </button>

            </div>
          </div>

        </div>
      </div>
    </main>
  );
}