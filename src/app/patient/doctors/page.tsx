"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type Doctor = { doctorId: string; name: string; specialization: string; experience: number; location?: string; fee?: string; rating?: string };

export default function DoctorsPage() {
  const router = useRouter();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("/api/doctors", { cache: "no-store" }).then(async response => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to load doctors.");
      setDoctors(data.doctors || []);
    }).catch(err => setError(err instanceof Error ? err.message : "Unable to load doctors.")).finally(()=>setLoading(false));
  }, []);
  const filtered = useMemo(() => doctors.filter(doctor => `${doctor.name} ${doctor.specialization} ${doctor.location || ""}`.toLowerCase().includes(search.toLowerCase())), [doctors,search]);
  return <main className="min-h-screen bg-background px-6 py-10"><div className="mx-auto max-w-6xl">
    <button onClick={()=>router.push("/patient/dashboard")} className="mb-8 rounded-lg border px-4 py-2">← Dashboard</button>
    <h1 className="text-4xl font-bold">Find a Verified Doctor</h1>
    <p className="mt-2 text-muted-foreground">Only doctors approved by the platform administrator are listed.</p>
    <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name, specialization or location..." className="mt-7 w-full rounded-lg border bg-background p-3"/>
    {loading && <p className="mt-8">Loading verified doctors...</p>}
    {error && <p role="alert" className="mt-8 text-red-600">{error}</p>}
    {!loading && !error && filtered.length===0 && <div className="mt-8 rounded-2xl border border-dashed p-10 text-center"><h2 className="text-xl font-bold">No verified doctors available</h2><p className="mt-2 text-muted-foreground">Please check again later. Doctor applications must be reviewed before profiles appear here.</p></div>}
    <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{filtered.map(doctor=><article key={doctor.doctorId} className="rounded-2xl border bg-card p-6 shadow-sm"><div className="text-3xl">🩺</div><h2 className="mt-4 text-xl font-bold">{doctor.name}</h2><p className="mt-1 text-primary">{doctor.specialization}</p><p className="mt-3 text-sm text-muted-foreground">Experience: {doctor.experience} years</p>{doctor.location && <p className="mt-1 text-sm text-muted-foreground">Location: {doctor.location}</p>}<button onClick={()=>router.push(`/patient/doctors/${doctor.doctorId}`)} className="mt-6 w-full rounded-lg bg-primary p-3 font-semibold text-primary-foreground">View profile</button></article>)}</div>
  </div></main>;
}
