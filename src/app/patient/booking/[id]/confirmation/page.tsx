"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Consultation } from "@/lib/medicalData";

export default function BookingConfirmationPage() {
  const router = useRouter();
  const [booking, setBooking] = useState<Consultation | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("id");
    if (!id) { setError("Booking reference is missing."); return; }
    fetch("/api/consultations", { cache: "no-store" })
      .then(async response => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Unable to load booking.");
        const found = (data.consultations || []).find((item: Consultation) => item.id === id);
        if (!found) throw new Error("Booking was not found in your account.");
        setBooking(found);
      })
      .catch(err => setError(err instanceof Error ? err.message : "Unable to load booking."));
  }, []);

  return <main className="min-h-screen bg-background px-6 py-10"><div className="mx-auto flex min-h-[75vh] max-w-2xl items-center"><div className="w-full rounded-3xl border bg-card p-10 text-center shadow-lg">
    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-4xl">✓</div>
    <h1 className="mt-6 text-3xl font-bold">Consultation Requested</h1>
    <p className="mt-3 text-muted-foreground">Your consultation request has been sent to the doctor.</p>
    {error && <p role="alert" className="mt-6 text-red-600">{error}</p>}
    {booking && <div className="mt-8 rounded-2xl border p-6 text-left">
      <p><strong>Doctor:</strong> {booking.doctorName}</p>
      <p className="mt-3"><strong>Date:</strong> {booking.date}</p>
      <p className="mt-3"><strong>Time:</strong> {booking.time}</p>
      <p className="mt-3"><strong>Status:</strong> <span className="capitalize">{booking.status}</span></p>
    </div>}
    <button onClick={()=>router.push("/patient/consultations")} className="mt-8 w-full rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground">View My Consultations</button>
    <button onClick={()=>router.push("/patient/dashboard")} className="mt-3 w-full rounded-lg border px-6 py-3">Back to Dashboard</button>
  </div></div></main>;
}
