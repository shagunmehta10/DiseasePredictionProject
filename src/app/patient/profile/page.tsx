"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function PatientProfilePage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [history, setHistory] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/patient/profile", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load your profile.");
        const data = await response.json();
        if (data.profile) {
          setName(data.profile.name || "");
          setAge(String(data.profile.age ?? ""));
          setPhone(data.profile.phone || "");
          setGender(data.profile.gender || "");
          setHistory(data.profile.history || "");
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !age || !phone || !gender) {
      alert("Please fill in all required fields.");
      return;
    }

    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/patient/profile", {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age, phone, gender, history }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to save profile.");
      router.push("/patient/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save profile.");
    } finally {
      setSaving(false);
    }

  };

  return (
    <main className="min-h-screen bg-background px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <button
          onClick={() => router.push("/patient/dashboard")}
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

          {error && <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}
          {loading ? <p className="mt-6">Loading profile...</p> : <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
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
              {saving ? "Saving..." : "Save & Continue"}
            </button>
          </form>}
        </div>
      </div>
    </main>
  );
}