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

router.push("/doctor/dashboard");

};

return ( <main className="min-h-screen bg-background px-6 py-12"> <div className="mx-auto max-w-2xl"> <div className="mb-8"> <p className="text-sm font-medium text-primary">Doctor Account</p>

      <h1 className="mt-2 text-4xl font-bold tracking-tight">
        Create your professional profile
      </h1>

      <p className="mt-3 text-muted-foreground">
        Add your professional information so patients can find and
        consult with you.
      </p>
    </div>

    <form
      onSubmit={handleContinue}
      className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8"
    >
      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Full name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Dr. John Doe"
            required
            className="w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Specialization
          </label>

          <select
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            required
            className="w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Select specialization</option>
            <option value="general-physician">General Physician</option>
            <option value="dermatologist">Dermatologist</option>
            <option value="cardiologist">Cardiologist</option>
            <option value="neurologist">Neurologist</option>
            <option value="pediatrician">Pediatrician</option>
            <option value="psychiatrist">Psychiatrist</option>
            <option value="orthopedic">Orthopedic</option>
            <option value="gynecologist">Gynecologist</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Years of experience
            </label>

            <input
              type="number"
              min="0"
              max="70"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              placeholder="5"
              required
              className="w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Medical license number
            </label>

            <input
              type="text"
              value={license}
              onChange={(e) => setLicense(e.target.value)}
              placeholder="License number"
              required
              className="w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Phone number
          </label>

          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your phone number"
            className="w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-primary px-6 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Continue to Doctor Dashboard
        </button>
      </div>
    </form>
  </div>
</main>

);
}
