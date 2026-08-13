"use client";

import { useRouter } from "next/navigation";
import { doctors } from "@/lib/medicalData";

export default function DoctorsPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-6xl">

        <button
          onClick={() => router.push("/patient/dashboard")}
          className="mb-8 rounded-lg border px-4 py-2"
        >
          ← Dashboard
        </button>

        <div className="mb-8">
          <p className="text-sm font-medium text-primary">
            Medical Consultants
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            Find the Right Doctor
          </h1>

          <p className="mt-2 text-muted-foreground">
            Browse doctors, check their profiles and book a consultation.
          </p>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <input
            placeholder="Search doctor..."
            className="rounded-lg border bg-background p-3 md:col-span-2"
            onChange={(e) => {
              const value = e.target.value.toLowerCase();

              document
                .querySelectorAll("[data-doctor]")
                .forEach((card) => {
                  const text =
                    card.textContent?.toLowerCase() || "";

                  (card as HTMLElement).style.display =
                    text.includes(value) ? "block" : "none";
                });
            }}
          />

          <select
            className="rounded-lg border bg-background p-3"
            onChange={(e) => {
              const value = e.target.value.toLowerCase();

              document
                .querySelectorAll("[data-doctor]")
                .forEach((card) => {
                  const specialization =
                    card.getAttribute("data-specialization") || "";

                  (card as HTMLElement).style.display =
                    !value || specialization === value
                      ? "block"
                      : "none";
                });
            }}
          >
            <option value="">All Specializations</option>
            <option value="general physician">
              General Physician
            </option>
            <option value="cardiologist">
              Cardiologist
            </option>
            <option value="dermatologist">
              Dermatologist
            </option>
            <option value="neurologist">
              Neurologist
            </option>
          </select>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <div
              key={doctor.id}
              data-doctor
              data-specialization={doctor.specialization.toLowerCase()}
              className="rounded-2xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl">
                  🩺
                </div>

                <div>
                  <h2 className="font-bold">
                    {doctor.name}
                  </h2>

                  <p className="text-sm text-primary">
                    {doctor.specialization}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                <p>⭐ {doctor.rating} rating</p>
                <p>Experience: {doctor.experience}</p>
                <p>📍 {doctor.location}</p>
                <p>Consultation: {doctor.fee}</p>
              </div>

              <button
                onClick={() =>
                  router.push(`/patient/doctors/${doctor.id}`)
                }
                className="mt-6 w-full rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground"
              >
                View Doctor & Book
              </button>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}