"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type PredictionResult = {
  disease?: string;
  confidence?: number;
};

export default function PredictionPage() {
  const router = useRouter();

  const [age, setAge] = useState("");
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [search, setSearch] = useState("");

  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loadingSymptoms, setLoadingSymptoms] = useState(true);
  const [predicting, setPredicting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadSymptoms = async () => {
      try {
        const response = await fetch("/api/symptoms", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to load symptoms");
        }

        const data = await response.json();
        setSymptoms(data.symptoms || []);
      } catch (error) {
        console.error(error);
        setError(
          "Unable to load symptoms. Please make sure the ML service is running."
        );
      } finally {
        setLoadingSymptoms(false);
      }
    };

    loadSymptoms();
  }, []);

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((current) =>
      current.includes(symptom)
        ? current.filter((item) => item !== symptom)
        : [...current, symptom]
    );

    setResult(null);
    setError("");
  };

  const predictDisease = async () => {
    const numericAge = Number(age);

    if (!age) {
      setError("Please enter your age.");
      return;
    }

    if (Number.isNaN(numericAge) || numericAge < 0 || numericAge > 120) {
      setError("Please enter a valid age between 0 and 120.");
      return;
    }

    if (selectedSymptoms.length === 0) {
      setError("Please select at least one symptom.");
      return;
    }

    setPredicting(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          age: numericAge,
          symptoms: selectedSymptoms,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.detail || "Prediction failed."
        );
      }

      setResult(data);
    } catch (error: any) {
      console.error(error);
      setError(error.message || "Unable to predict disease.");
    } finally {
      setPredicting(false);
    }
  };

  const filteredSymptoms = symptoms.filter((symptom) =>
    symptom.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#fffaf5] text-slate-900">

      {/* Top Navigation */}
      <header className="border-b border-orange-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-xl text-white shadow-sm">
              🩺
            </div>

            <div>
              <p className="font-bold text-slate-900">
                HealthPredict
              </p>

              <p className="text-xs text-slate-500">
                AI Health Assistant
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => router.push("/patient/dashboard")}
            className="rounded-xl border border-orange-200 bg-white px-4 py-2 text-sm font-medium text-orange-600 transition hover:bg-orange-50"
          >
            ← Dashboard
          </button>

        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 via-orange-400 to-amber-300 p-8 text-white shadow-xl md:p-10">

          <div className="relative z-10 max-w-3xl">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur">
              <span>✦</span>
              AI-Powered Health Analysis
            </div>

            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Understand your symptoms
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-orange-50 md:text-lg">
              Select the symptoms you are experiencing and our trained
              machine-learning model will provide a possible disease
              prediction.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">

              <div className="rounded-xl bg-white/15 px-4 py-2 text-sm backdrop-blur">
                ✓ AI Analysis
              </div>

              <div className="rounded-xl bg-white/15 px-4 py-2 text-sm backdrop-blur">
                ✓ 41 Conditions
              </div>

              <div className="rounded-xl bg-white/15 px-4 py-2 text-sm backdrop-blur">
                ✓ 132 Symptoms
              </div>

            </div>

          </div>

          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-32 right-20 h-72 w-72 rounded-full bg-white/10" />

        </section>

        {/* Main Grid */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">

          {/* Left */}
          <div className="space-y-8">

            {/* Patient Info */}
            <section className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-xl">
                  👤
                </div>

                <div>
                  <h2 className="text-xl font-bold">
                    Patient Information
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Enter your age before starting the analysis.
                  </p>
                </div>

              </div>

              <div className="mt-6 max-w-sm">

                <label className="text-sm font-semibold text-slate-700">
                  Age
                </label>

                <div className="relative mt-2">

                  <input
                    type="number"
                    min="0"
                    max="120"
                    value={age}
                    onChange={(e) => {
                      setAge(e.target.value);
                      setError("");
                    }}
                    placeholder="e.g. 21"
                    className="w-full rounded-xl border border-orange-100 bg-[#fffaf5] px-4 py-3 pr-16 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                  />

                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                    years
                  </span>

                </div>

              </div>

            </section>

            {/* Symptoms */}
            <section className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">

              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

                <div>
                  <h2 className="text-xl font-bold">
                    Select Your Symptoms
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Choose all symptoms you are currently experiencing.
                  </p>
                </div>

                <div className="relative">

                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    🔍
                  </span>

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search symptoms"
                    className="w-full rounded-xl border border-orange-100 bg-[#fffaf5] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100 md:w-64"
                  />

                </div>

              </div>

              {/* Selected */}
              {selectedSymptoms.length > 0 && (
                <div className="mt-6 rounded-xl bg-orange-50 p-4">

                  <div className="flex items-center justify-between">

                    <p className="text-sm font-semibold text-orange-700">
                      Selected symptoms ({selectedSymptoms.length})
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSymptoms([]);
                        setResult(null);
                      }}
                      className="text-xs font-medium text-orange-600 hover:text-orange-800"
                    >
                      Clear all
                    </button>

                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">

                    {selectedSymptoms.map((symptom) => (
                      <button
                        key={symptom}
                        type="button"
                        onClick={() => toggleSymptom(symptom)}
                        className="rounded-full bg-orange-500 px-3 py-1.5 text-xs font-medium capitalize text-white transition hover:bg-orange-600"
                      >
                        {symptom.replaceAll("_", " ")} ×
                      </button>
                    ))}

                  </div>

                </div>
              )}

              {/* Symptom List */}
              {loadingSymptoms ? (

                <div className="flex h-64 items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-orange-100 border-t-orange-500" />
                    <p className="mt-4 text-sm text-slate-500">
                      Loading symptoms...
                    </p>
                  </div>
                </div>

              ) : (

                <div className="mt-6 grid max-h-[520px] gap-3 overflow-y-auto pr-2 sm:grid-cols-2">

                  {filteredSymptoms.map((symptom) => {

                    const selected =
                      selectedSymptoms.includes(symptom);

                    return (
                      <button
                        key={symptom}
                        type="button"
                        onClick={() => toggleSymptom(symptom)}
                        className={`group flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                          selected
                            ? "border-orange-300 bg-orange-50"
                            : "border-slate-100 bg-white hover:border-orange-200 hover:bg-orange-50/50"
                        }`}
                      >

                        <div
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs font-bold transition ${
                            selected
                              ? "border-orange-500 bg-orange-500 text-white"
                              : "border-slate-300 bg-white group-hover:border-orange-400"
                          }`}
                        >
                          {selected ? "✓" : ""}
                        </div>

                        <span
                          className={`text-sm capitalize ${
                            selected
                              ? "font-semibold text-orange-700"
                              : "text-slate-700"
                          }`}
                        >
                          {symptom.replaceAll("_", " ")}
                        </span>

                      </button>
                    );
                  })}

                  {filteredSymptoms.length === 0 && (
                    <div className="col-span-full rounded-xl bg-slate-50 py-12 text-center">
                      <div className="text-3xl">🔎</div>
                      <p className="mt-3 font-medium">
                        No symptoms found
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        Try a different search term.
                      </p>
                    </div>
                  )}

                </div>

              )}

            </section>

            {/* Error */}
            {error && (
              <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <span>⚠️</span>
                <p>{error}</p>
              </div>
            )}

          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">

            {/* Summary */}
            <section className="sticky top-6 rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50">
                  🧠
                </div>

                <div>
                  <h2 className="font-bold">
                    Analysis Summary
                  </h2>

                  <p className="text-xs text-slate-500">
                    Ready when you are
                  </p>
                </div>

              </div>

              <div className="mt-6 space-y-3">

                <div className="flex items-center justify-between rounded-xl bg-[#fffaf5] p-4">
                  <span className="text-sm text-slate-500">
                    Patient age
                  </span>

                  <span className="font-bold">
                    {age ? `${age} yrs` : "—"}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-[#fffaf5] p-4">
                  <span className="text-sm text-slate-500">
                    Symptoms
                  </span>

                  <span className="font-bold">
                    {selectedSymptoms.length}
                  </span>
                </div>

              </div>

              <button
                type="button"
                onClick={predictDisease}
                disabled={
                  predicting ||
                  loadingSymptoms ||
                  selectedSymptoms.length === 0 ||
                  !age
                }
                className="mt-6 w-full rounded-xl bg-orange-500 px-5 py-3.5 font-semibold text-white shadow-md shadow-orange-200 transition hover:bg-orange-600 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
              >
                {predicting
                  ? "Analyzing..."
                  : "🔬 Analyze Symptoms"}
              </button>

              <p className="mt-4 text-center text-xs leading-5 text-slate-400">
                Analysis usually takes only a few seconds.
              </p>

            </section>

            {/* How it works */}
            <section className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">

              <h3 className="font-bold">
                How it works
              </h3>

              <div className="mt-5 space-y-5">

                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-600">
                    1
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Enter your age
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Provide your basic information.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-600">
                    2
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Select symptoms
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Choose the symptoms you are experiencing.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-600">
                    3
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Get your result
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      The ML model analyzes the selected symptoms.
                    </p>
                  </div>
                </div>

              </div>

            </section>

          </aside>

        </div>

        {/* Result */}
        {result && (
          <section className="mt-8 overflow-hidden rounded-2xl border border-orange-200 bg-white shadow-lg">

            <div className="bg-gradient-to-r from-orange-500 to-amber-400 p-6 text-white">

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-2xl">
                  ✓
                </div>

                <div>
                  <p className="text-sm text-orange-50">
                    AI Analysis Complete
                  </p>

                  <h2 className="text-2xl font-bold">
                    Prediction Result
                  </h2>
                </div>

              </div>

            </div>

            <div className="p-6 md:p-8">

              <div className="grid gap-6 md:grid-cols-2">

                <div className="rounded-2xl bg-orange-50 p-6">

                  <p className="text-sm font-medium text-orange-600">
                    Possible condition
                  </p>

                  <h3 className="mt-2 text-3xl font-bold capitalize text-slate-900">
                    {result.disease || "Unknown"}
                  </h3>

                </div>

                <div className="rounded-2xl bg-slate-50 p-6">

                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-500">
                      Model confidence
                    </p>

                    <p className="font-bold text-orange-600">
                      {typeof result.confidence === "number"
                        ? `${(result.confidence * 100).toFixed(1)}%`
                        : "—"}
                    </p>
                  </div>

                  {typeof result.confidence === "number" && (
                    <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">

                      <div
                        className="h-full rounded-full bg-orange-500 transition-all"
                        style={{
                          width: `${Math.min(
                            result.confidence * 100,
                            100
                          )}%`,
                        }}
                      />

                    </div>
                  )}

                </div>

              </div>

              <div className="mt-6 rounded-xl border border-orange-100 p-5">

                <p className="text-sm font-semibold">
                  Symptoms analyzed
                </p>

                <div className="mt-3 flex flex-wrap gap-2">

                  {selectedSymptoms.map((symptom) => (
                    <span
                      key={symptom}
                      className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-medium capitalize text-orange-700"
                    >
                      {symptom.replaceAll("_", " ")}
                    </span>
                  ))}

                </div>

              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">

                <button
                  type="button"
                  onClick={() => router.push("/patient/doctors")}
                  className="rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
                >
                  🩺 Consult a Doctor
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setResult(null);
                    setSelectedSymptoms([]);
                  }}
                  className="rounded-xl border border-orange-200 px-6 py-3 font-semibold text-orange-600 transition hover:bg-orange-50"
                >
                  Start New Analysis
                </button>

              </div>

              <div className="mt-6 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-800">
                ⚠️ This result is an AI-generated prediction for
                informational purposes only. It is not a medical diagnosis.
                Please consult a qualified healthcare professional for
                proper evaluation and treatment.
              </div>

            </div>

          </section>
        )}

        {/* Footer */}
        <div className="mt-10 text-center text-xs text-slate-400">
          <p>
            Your health information should always be reviewed by a qualified
            healthcare professional.
          </p>
        </div>

      </div>
    </main>
  );
}