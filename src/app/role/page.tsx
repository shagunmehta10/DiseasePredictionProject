"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RolePage() {
  const router = useRouter();

  const [role, setRole] = useState<"patient" | "doctor" | null>(null);

  const [patientName, setPatientName] = useState("");
  const [patientAge, setPatientAge] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [patientGender, setPatientGender] = useState("");
  const [patientHistory, setPatientHistory] = useState("");

  const [doctorName, setDoctorName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [experience, setExperience] = useState("");
  const [license, setLicense] = useState("");
  const [doctorPhone, setDoctorPhone] = useState("");

  const savePatientProfile = () => {
    if (
      !patientName ||
      !patientAge ||
      !patientPhone ||
      !patientGender
    ) {
      alert("Please fill in all required patient fields.");
      return;
    }

    const patientProfile = {
      name: patientName,
      age: patientAge,
      phone: patientPhone,
      gender: patientGender,
      history: patientHistory,
    };

    localStorage.setItem(
      "patientProfile",
      JSON.stringify(patientProfile)
    );

    alert("Patient profile saved successfully.");

    router.push("/patient/dashboard");
  };

  const saveDoctorProfile = () => {
    if (
      !doctorName ||
      !specialization ||
      !experience ||
      !license ||
      !doctorPhone
    ) {
      alert("Please fill in all doctor profile fields.");
      return;
    }

    const doctorProfile = {
      name: doctorName,
      specialization,
      experience,
      license,
      phone: doctorPhone,
    };

    localStorage.setItem(
      "doctorProfile",
      JSON.stringify(doctorProfile)
    );

    alert("Doctor profile saved successfully.");

    router.push("/doctor/dashboard");
  };

  if (role === "patient") {
    return (
      <main className="min-h-screen bg-[#fffaf5] px-6 py-12">
        <div className="mx-auto max-w-3xl">

          <button
            onClick={() => setRole(null)}
            className="mb-8 rounded-lg border border-orange-200 bg-white px-4 py-2 text-orange-600"
          >
            ← Back
          </button>

          <div className="rounded-2xl border border-orange-100 bg-white p-8 shadow-sm">

            <div className="mb-8">
              <p className="text-sm font-medium text-orange-500">
                Patient Registration
              </p>

              <h1 className="mt-2 text-3xl font-bold">
                Patient Profile
              </h1>

              <p className="mt-2 text-slate-500">
                Complete your patient information before consulting a doctor.
              </p>
            </div>

            <div className="grid gap-5">

              <div>
                <label className="text-sm font-semibold">
                  Full Name *
                </label>

                <input
                  className="mt-2 w-full rounded-xl border border-orange-100 p-3 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                  placeholder="Enter your full name"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-semibold">
                  Age *
                </label>

                <input
                  className="mt-2 w-full rounded-xl border border-orange-100 p-3 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                  placeholder="Enter your age"
                  type="number"
                  value={patientAge}
                  onChange={(e) => setPatientAge(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-semibold">
                  Gender *
                </label>

                <select
                  className="mt-2 w-full rounded-xl border border-orange-100 bg-white p-3 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                  value={patientGender}
                  onChange={(e) => setPatientGender(e.target.value)}
                >
                  <option value="">Select Gender</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">
                    Prefer not to say
                  </option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold">
                  Phone Number *
                </label>

                <input
                  className="mt-2 w-full rounded-xl border border-orange-100 p-3 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                  placeholder="Enter your phone number"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-semibold">
                  Medical History
                </label>

                <textarea
                  className="mt-2 w-full rounded-xl border border-orange-100 p-3 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                  placeholder="Enter medical history (optional)"
                  rows={5}
                  value={patientHistory}
                  onChange={(e) => setPatientHistory(e.target.value)}
                />
              </div>

              <button
                type="button"
                onClick={savePatientProfile}
                className="rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white transition hover:bg-orange-600"
              >
                Save Patient Profile
              </button>

            </div>
          </div>
        </div>
      </main>
    );
  }

  if (role === "doctor") {
    return (
      <main className="min-h-screen bg-[#fffaf5] px-6 py-12">
        <div className="mx-auto max-w-3xl">

          <button
            onClick={() => setRole(null)}
            className="mb-8 rounded-lg border border-orange-200 bg-white px-4 py-2 text-orange-600"
          >
            ← Back
          </button>

          <div className="rounded-2xl border border-orange-100 bg-white p-8 shadow-sm">

            <p className="text-sm font-medium text-orange-500">
              Doctor Registration
            </p>

            <h1 className="mt-2 text-3xl font-bold">
              Doctor Profile
            </h1>

            <p className="mt-2 text-slate-500">
              Create your professional profile.
            </p>

            <div className="mt-8 grid gap-5">

              <input
                className="rounded-xl border border-orange-100 p-3"
                placeholder="Doctor Name"
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
              />

              <input
                className="rounded-xl border border-orange-100 p-3"
                placeholder="Specialization"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
              />

              <input
                className="rounded-xl border border-orange-100 p-3"
                placeholder="Years of Experience"
                type="number"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
              />

              <input
                className="rounded-xl border border-orange-100 p-3"
                placeholder="Medical License Number"
                value={license}
                onChange={(e) => setLicense(e.target.value)}
              />

              <input
                className="rounded-xl border border-orange-100 p-3"
                placeholder="Phone Number"
                value={doctorPhone}
                onChange={(e) => setDoctorPhone(e.target.value)}
              />

              <button
                type="button"
                onClick={saveDoctorProfile}
                className="rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white transition hover:bg-orange-600"
              >
                Save Doctor Profile
              </button>

            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fffaf5] px-6 py-12">

      <div className="mx-auto flex min-h-[80vh] max-w-4xl flex-col justify-center">

        <div className="mb-10 text-center">

          <p className="text-sm font-medium text-orange-500">
            HealthPredict
          </p>

          <h1 className="mt-3 text-4xl font-bold md:text-5xl">
            Choose your account type
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            Select whether you are using the platform as a patient or a
            medical professional.
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2">

          <button
            onClick={() => setRole("patient")}
            className="rounded-2xl border border-orange-100 bg-white p-8 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="text-4xl">
              👤
            </div>

            <h2 className="mt-6 text-2xl font-bold">
              I am a Patient
            </h2>

            <p className="mt-3 text-slate-500">
              Get disease predictions, check symptoms, find doctors,
              and book consultations.
            </p>

            <div className="mt-6 font-medium text-orange-500">
              Continue as Patient →
            </div>
          </button>

          <button
            onClick={() => setRole("doctor")}
            className="rounded-2xl border border-orange-100 bg-white p-8 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="text-4xl">
              🩺
            </div>

            <h2 className="mt-6 text-2xl font-bold">
              I am a Doctor
            </h2>

            <p className="mt-3 text-slate-500">
              Create your professional profile and provide
              consultations to patients.
            </p>

            <div className="mt-6 font-medium text-orange-500">
              Continue as Doctor →
            </div>
          </button>

        </div>
      </div>
    </main>
  );
}