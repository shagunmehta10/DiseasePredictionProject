"use client";

import { useEffect, useState, FormEvent } from "react";

export default function DoctorProfilePage() {
  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [experience, setExperience] = useState("");
  const [phone, setPhone] = useState("");
  const [availability, setAvailability] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/doctor/profile", { cache: "no-store" })
      .then(async response => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Unable to load profile.");
        setName(data.profile.name || "");
        setSpecialization(data.profile.specialization || "");
        setExperience(String(data.profile.experience ?? ""));
        setPhone(data.profile.phone || "");
        setAvailability((data.profile.availability || []).join(", "));
      })
      .catch(error => setMessage(error instanceof Error ? error.message : "Unable to load profile."))
      .finally(() => setLoading(false));
  }, []);

  async function save(event: FormEvent) {
    event.preventDefault(); setSaving(true); setMessage("");
    try {
      const response = await fetch("/api/doctor/profile", {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, specialization, experience, phone, availability: availability.split(",").map(slot => slot.trim()).filter(Boolean) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to save profile.");
      setMessage("Professional profile updated.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to save profile.");
    } finally { setSaving(false); }
  }

  return <main className="min-h-screen bg-background px-6 py-12"><div className="mx-auto max-w-2xl">
    <h1 className="text-3xl font-bold">My Professional Profile</h1>
    <p className="mt-3 text-muted-foreground">Your verified professional details.</p>
    {message && <p role="status" className="mt-5 rounded-lg border p-3">{message}</p>}
    {loading ? <p className="mt-6">Loading profile...</p> : <form onSubmit={save} className="mt-7 grid gap-5 rounded-2xl border bg-card p-8">
      <label className="grid gap-2">Full name<input required value={name} onChange={e=>setName(e.target.value)} className="rounded-lg border p-3"/></label>
      <label className="grid gap-2">Specialization<input required value={specialization} onChange={e=>setSpecialization(e.target.value)} className="rounded-lg border p-3"/></label>
      <label className="grid gap-2">Years of experience<input required type="number" min="0" max="70" value={experience} onChange={e=>setExperience(e.target.value)} className="rounded-lg border p-3"/></label>
      <label className="grid gap-2">Phone<input value={phone} onChange={e=>setPhone(e.target.value)} className="rounded-lg border p-3"/></label>
      <label className="grid gap-2">Available appointment times (comma-separated)<input value={availability} onChange={e=>setAvailability(e.target.value)} placeholder="10:00 AM, 2:00 PM" className="rounded-lg border p-3"/><span className="text-xs text-muted-foreground">Patients can book only the time slots you list here.</span></label>
      <button disabled={saving} className="rounded-lg bg-primary p-3 font-semibold text-primary-foreground">{saving ? "Saving..." : "Save profile"}</button>
    </form>}
  </div></main>;
}
