"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { doctors } from "@/lib/medicalData";

export default function BookingPage() {
  const params = useParams();
  const router = useRouter();
  const doctor = doctors.find((item) => item.id === params.id);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  if (!doctor) return <main className="min-h-screen p-10"><h1 className="text-3xl font-bold">Doctor Not Found</h1></main>;

  async function handleBooking() {
    if (!date || !time || reason.trim().length < 5) {
      setError("Enter a date, time and reason of at least 5 characters.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ doctorId: doctor.id, date, time, reason: reason.trim() }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to book consultation.");
      router.push(`/patient/booking/${doctor.id}/confirmation?id=${encodeURIComponent(data.consultation.id)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to book consultation.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <button onClick={() => router.push(`/patient/doctors/${doctor.id}`)} className="mb-8 rounded-lg border px-4 py-2">← Back to Doctor</button>
        <div className="rounded-3xl border bg-card p-8 shadow-sm">
          <p className="text-sm font-medium text-primary">Book Consultation</p>
          <h1 className="mt-2 text-3xl font-bold">{doctor.name}</h1>
          <p className="mt-2 text-muted-foreground">{doctor.specialization} • {doctor.fee}</p>
          {error && <p role="alert" className="mt-5 rounded-lg border border-red-300 p-3 text-red-700">{error}</p>}
          <div className="mt-8 grid gap-6">
            <label className="grid gap-2 font-medium">Consultation Date *
              <input type="date" value={date} min={new Date().toISOString().slice(0,10)} onChange={e=>setDate(e.target.value)} className="w-full rounded-lg border bg-background p-3"/>
            </label>
            <label className="grid gap-2 font-medium">Consultation Time *
              <select value={time} onChange={e=>setTime(e.target.value)} className="w-full rounded-lg border bg-background p-3">
                <option value="">Select available time</option>
                {doctor.availability.map(slot=><option key={slot} value={slot}>{slot}</option>)}
              </select>
            </label>
            <label className="grid gap-2 font-medium">Reason for Consultation *
              <textarea value={reason} onChange={e=>setReason(e.target.value)} rows={6} maxLength={2000} placeholder="Describe your reason for consultation..." className="w-full rounded-lg border bg-background p-3"/>
            </label>
            <div className="rounded-xl bg-primary/5 p-5 flex justify-between"><span>Consultation Fee</span><strong>{doctor.fee}</strong></div>
            <button disabled={saving} onClick={handleBooking} className="rounded-lg bg-primary px-6 py-4 font-semibold text-primary-foreground">{saving ? "Booking..." : "Confirm Consultation"}</button>
          </div>
        </div>
      </div>
    </main>
  );
}
