"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export default function DoctorApplicationPage() {
  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [experience, setExperience] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault(); setLoading(true); setMessage("");
    try {
      const response = await fetch("/api/doctor/application", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, specialization, experience, licenseNumber, phone }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to submit application.");
      setMessage(data.message || "Application submitted for review.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to submit application.");
    } finally { setLoading(false); }
  }

  return <main className="min-h-screen bg-background px-6 py-12"><div className="mx-auto max-w-2xl rounded-2xl border bg-card p-8">
    <h1 className="text-3xl font-bold">Apply as a Doctor</h1>
    <p className="mt-3 text-muted-foreground">Submit your professional details for administrator verification. Doctor access is enabled only after approval.</p>
    {message && <p role="status" className="mt-5 rounded-lg border p-3">{message}</p>}
    <form onSubmit={submit} className="mt-7 grid gap-4">
      <input required value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="rounded-lg border p-3"/>
      <select required value={specialization} onChange={e=>setSpecialization(e.target.value)} className="rounded-lg border p-3"><option value="">Select specialization</option>{["General Physician","Dermatologist","Cardiologist","Neurologist","Pediatrician","Psychiatrist","Orthopedic","Gynecologist","Other"].map(v=><option key={v}>{v}</option>)}</select>
      <input required type="number" min="0" max="70" value={experience} onChange={e=>setExperience(e.target.value)} placeholder="Years of experience" className="rounded-lg border p-3"/>
      <input required value={licenseNumber} onChange={e=>setLicenseNumber(e.target.value)} placeholder="Medical license number" className="rounded-lg border p-3"/>
      <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Phone number (optional)" className="rounded-lg border p-3"/>
      <button disabled={loading} className="rounded-lg bg-primary p-3 font-semibold text-primary-foreground">{loading ? "Submitting..." : "Submit for verification"}</button>
    </form>
    <Link href="/login" className="mt-6 inline-block text-primary">Back to login</Link>
  </div></main>;
}
