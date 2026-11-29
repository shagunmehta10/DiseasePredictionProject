"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Doctor = { doctorId: string; name: string; specialization: string; experience: number; location?: string; about?: string; fee?: string; rating?: string; availability: string[] };
export default function DoctorDetailsPage() {
  const params = useParams(); const router = useRouter();
  const [doctor,setDoctor]=useState<Doctor|null>(null); const [error,setError]=useState("");
  useEffect(()=>{fetch(`/api/doctors/${encodeURIComponent(String(params.id))}`,{cache:"no-store"}).then(async response=>{const data=await response.json();if(!response.ok)throw new Error(data.error||"Doctor not found.");setDoctor(data.doctor);}).catch(err=>setError(err instanceof Error?err.message:"Unable to load doctor."));},[params.id]);
  if(error)return <main className="min-h-screen p-10"><p role="alert">{error}</p><button onClick={()=>router.push("/patient/doctors")} className="mt-5 rounded-lg border px-4 py-2">Back to doctors</button></main>;
  if(!doctor)return <main className="min-h-screen p-10">Loading verified doctor...</main>;
  return <main className="min-h-screen bg-background px-6 py-10"><div className="mx-auto max-w-4xl"><button onClick={()=>router.push("/patient/doctors")} className="mb-8 rounded-lg border px-4 py-2">← Back to Doctors</button><div className="rounded-3xl border bg-card p-8 shadow-sm"><div className="flex items-center gap-5"><div className="text-5xl">🩺</div><div><h1 className="text-3xl font-bold">{doctor.name}</h1><p className="mt-2 text-primary">{doctor.specialization}</p><span className="mt-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm">Administrator verified</span></div></div><div className="mt-8 grid gap-4 md:grid-cols-3"><div className="rounded-xl border p-4"><p className="text-sm text-muted-foreground">Experience</p><strong>{doctor.experience} years</strong></div><div className="rounded-xl border p-4"><p className="text-sm text-muted-foreground">Location</p><strong>{doctor.location||"Not provided"}</strong></div><div className="rounded-xl border p-4"><p className="text-sm text-muted-foreground">Consultation fee</p><strong>{doctor.fee||"Contact clinic"}</strong></div></div>{doctor.about&&<p className="mt-8 leading-7 text-muted-foreground">{doctor.about}</p>}<h2 className="mt-8 text-xl font-bold">Available times</h2><div className="mt-4 flex flex-wrap gap-3">{doctor.availability?.map(slot=><span key={slot} className="rounded-lg border px-4 py-2">{slot}</span>)}</div><button onClick={()=>router.push(`/patient/booking/${doctor.doctorId}`)} className="mt-8 rounded-lg bg-primary px-8 py-4 font-semibold text-primary-foreground">Book consultation</button></div></div></main>;
}
