"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PatientProfilePage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [history, setHistory] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !age || !phone || !gender) {
      alert("Please fill in all required fields.");
      return;
    }

    localStorage.setItem(
      "patientProfile",
      JSON.stringify({
        name,
        age,
        phone,
        gender,
        history,
      })
    );

    router.push("/patient/dashboard");
  };

  return (
    <main className="min-h-screen bg-background px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <button
          onClick={() => router.push("/role")}
          className="mb-8 rounded-lg border px-4 py-2"
        >
          ← Back
        </button>

        <div className="rounded-2xl border bg-card p-8 shadow-sm">
          <p className="text-sm font-medium text-primary">
            Patient Registration
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            Create your patient profile
          </h1>

          <p className="mt-3 text-muted-foreground">
            Enter your basic information to personalize your healthcare
            experience.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
            <input
              className="rounded-lg border bg-background p-3"
              placeholder="Full Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              className="rounded-lg border bg-background p-3"
              placeholder="Age *"
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />

            <select
              className="rounded-lg border bg-background p-3"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="">Select Gender *</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">
                Prefer not to say
              </option>
            </select>

            <input
              className="rounded-lg border bg-background p-3"
              placeholder="Phone Number *"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <textarea
              className="rounded-lg border bg-background p-3"
              placeholder="Medical history (optional)"
              rows={5}
              value={history}
              onChange={(e) => setHistory(e.target.value)}
            />

            <button
              type="submit"
              className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground"
            >
              Save & Continue
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}