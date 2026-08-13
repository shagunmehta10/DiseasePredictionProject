"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import {
  doctors,
  Consultation,
  getConsultations,
  saveConsultations,
} from "@/lib/medicalData";

export default function BookingPage() {
  const params = useParams();
  const router = useRouter();

  const doctor = doctors.find(
    (item) => item.id === params.id
  );

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");

  if (!doctor) {
    return (
      <main className="min-h-screen bg-background p-10">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold">
            Doctor Not Found
          </h1>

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

  const handleBooking = () => {
    if (!date || !time || !reason.trim()) {
      alert("Please complete all booking fields.");
      return;
    }

    const patientData = localStorage.getItem(
      "patientProfile"
    );

    if (!patientData) {
      alert("Please create your patient profile first.");
      router.push("/patient/profile");
      return;
    }

    const patient = JSON.parse(patientData);

    const consultation: Consultation = {
      id: `consultation-${Date.now()}`,
      doctorId: doctor.id,
      doctorName: doctor.name,
      patientName: patient.name,
      patientPhone: patient.phone,
      date,
      time,
      reason: reason.trim(),
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    const consultations = getConsultations();

    saveConsultations([
      ...consultations,
      consultation,
    ]);

    router.push(
      `/patient/booking/${doctor.id}/confirmation`
    );
  };

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-3xl">

        <button
          onClick={() =>
            router.push(`/patient/doctors/${doctor.id}`)
          }
          className="mb-8 rounded-lg border px-4 py-2"
        >
          ← Back to Doctor
        </button>

        <div className="rounded-3xl border bg-card p-8 shadow-sm">

          <p className="text-sm font-medium text-primary">
            Book Consultation
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            {doctor.name}
          </h1>

          <p className="mt-2 text-muted-foreground">
            {doctor.specialization} • {doctor.fee}
          </p>

          <div className="mt-8 grid gap-6">

            {/* Date */}
            <div>
              <label className="mb-2 block font-medium">
                Consultation Date *
              </label>

              <input
                type="date"
                value={date}
                min={new Date()
                  .toISOString()
                  .split("T")[0]}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg border bg-background p-3"
              />
            </div>

            {/* Time */}
            <div>
              <label className="mb-2 block font-medium">
                Consultation Time *
              </label>

              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-lg border bg-background p-3"
              >
                <option value="">
                  Select available time
                </option>

                {doctor.availability.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            {/* Reason */}
            <div>
              <label className="mb-2 block font-medium">
                Reason for Consultation *
              </label>

              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={6}
                placeholder="Describe your symptoms or reason for consultation..."
                className="w-full rounded-lg border bg-background p-3"
              />
            </div>

            {/* Fee */}
            <div className="rounded-xl bg-primary/5 p-5">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  Consultation Fee
                </span>

                <strong className="text-xl">
                  {doctor.fee}
                </strong>
              </div>
            </div>

            {/* Confirm */}
            <button
              onClick={handleBooking}
              className="rounded-lg bg-primary px-6 py-4 font-semibold text-primary-foreground"
            >
              Confirm Consultation
            </button>

          </div>
        </div>
      </div>
    </main>
  );
}