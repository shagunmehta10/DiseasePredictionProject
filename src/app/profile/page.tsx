"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DoctorProfilePage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [experience, setExperience] = useState("");
  const [license, setLicense] = useState("");
  const [phone, setPhone] = useState("");

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !specialization || !experience || !license || !phone) {
      alert("Please fill in all fields.");
      return;
    }

    // Save doctor information locally for now
    localStorage.setItem(
      "doctorProfile",
      JSON.stringify({
        name,
        specialization,
        experience,
        license,
        phone,
      })
    );

    // Go directly to doctor dashboard
    router.push("/doctor/dashboard");
  };

  return (
    <main className="min-h-screen bg-background px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10">
          <p className="text-sm font-medium text-primary">
            Doctor Registration
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            Create your professional profile
          </h1>

          <p className="mt-3 text-muted-foreground">
            Add your professional information so patients can find and
            consult with you.
          </p>
        </div>

        <form
          onSubmit={handleContinue}
          className="rounded-2xl border border-border bg-card p-8 shadow-sm"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Full Name
              </label>

              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dr. John Smith"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Specialization
              </label>

              <input
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                placeholder="Cardiologist"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Years of Experience
              </label>

              <input
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder="10"
                type="number"
                min="0"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Medical License Number
              </label>

              <input
                value={license}
                onChange={(e) => setLicense(e.target.value)}
                placeholder="MED123456"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium">
                Phone Number
              </label>

              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 9876543210"
                type="tel"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-8 w-full rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Continue to Doctor Dashboard
          </button>
        </form>
      </div>
    </main>
  );
}