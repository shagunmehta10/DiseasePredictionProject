'use client'

import * as React from "react";
import { SplineScene } from "@/components/ui/spline";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";
import { PromptBox } from "@/components/ui/chatgpt-prompt-input";
import { Hero1 } from "@/components/ui/hero-1";
import {
  Search,
  X,
  Plus,
  Loader2,
  Sparkles,
} from "lucide-react";

export function SplineSceneBasic() {
  return (
    <Card className="w-full h-[500px] bg-black/[0.96] relative overflow-hidden">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />

      <div className="flex h-full">
        {/* Left content */}
        <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
            Interactive 3D
          </h1>

          <p className="mt-4 text-neutral-300 max-w-lg">
            Bring your UI to life with beautiful 3D scenes. Create immersive
            experiences that capture attention and enhance your design.
          </p>
        </div>

        {/* Right content */}
        <div className="flex-1 relative">
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>
      </div>
    </Card>
  );
}


/* ============================================================
   Symptom Selector
   ============================================================ */

function SymptomSelector({
  selectedSymptoms,
  onChange,
}: {
  selectedSymptoms: string[];
  onChange: (symptoms: string[]) => void;
}) {
  const [search, setSearch] = React.useState("");
  const [availableSymptoms, setAvailableSymptoms] = React.useState<string[]>(
    []
  );
  const [loadingSymptoms, setLoadingSymptoms] = React.useState(true);

  /*
   * We fetch the actual model feature names from the backend.
   * This prevents the frontend from maintaining a second,
   * potentially outdated symptom list.
   */
  React.useEffect(() => {
    async function loadSymptoms() {
      try {
        const response = await fetch("/api/symptoms");

        if (!response.ok) {
          throw new Error("Failed to load symptoms");
        }

        const data = await response.json();

        if (Array.isArray(data.symptoms)) {
          setAvailableSymptoms(data.symptoms);
        }
      } catch (error) {
        console.error("Failed to load symptoms:", error);
      } finally {
        setLoadingSymptoms(false);
      }
    }

    loadSymptoms();
  }, []);

  const filteredSymptoms = React.useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return availableSymptoms
        .filter((symptom) => !selectedSymptoms.includes(symptom))
        .slice(0, 20);
    }

    return availableSymptoms
      .filter((symptom) => {
        return (
          !selectedSymptoms.includes(symptom) &&
          symptom.toLowerCase().includes(query)
        );
      })
      .slice(0, 20);
  }, [availableSymptoms, selectedSymptoms, search]);

  function addSymptom(symptom: string) {
    if (selectedSymptoms.includes(symptom)) {
      return;
    }

    onChange([...selectedSymptoms, symptom]);
    setSearch("");
  }

  function removeSymptom(symptom: string) {
    onChange(
      selectedSymptoms.filter(
        (selected) => selected !== symptom
      )
    );
  }

  return (
    <div className="w-full space-y-4">
      {/* Search box */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />

        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={
            loadingSymptoms
              ? "Loading symptoms..."
              : "Search for a symptom..."
          }
          disabled={loadingSymptoms}
          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-slate-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-200 disabled:bg-slate-50"
        />
      </div>

      {/* Selected symptoms */}
      {selectedSymptoms.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold text-slate-700">
            Selected symptoms ({selectedSymptoms.length})
          </p>

          <div className="flex flex-wrap gap-2">
            {selectedSymptoms.map((symptom) => (
              <div
                key={symptom}
                className="flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1.5 text-sm font-medium text-teal-800"
              >
                <span>
                  {symptom.replace(/_/g, " ")}
                </span>

                <button
                  type="button"
                  onClick={() => removeSymptom(symptom)}
                  className="rounded-full hover:bg-teal-200 transition"
                  aria-label={`Remove ${symptom}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Suggestions */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100">
          <p className="text-sm font-semibold text-slate-700">
            {search
              ? "Matching symptoms"
              : "Common symptoms"}
          </p>
        </div>

        {loadingSymptoms ? (
          <div className="flex items-center justify-center gap-2 p-6 text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Loading symptoms...</span>
          </div>
        ) : filteredSymptoms.length > 0 ? (
          <div className="max-h-64 overflow-y-auto">
            {filteredSymptoms.map((symptom) => (
              <button
                key={symptom}
                type="button"
                onClick={() => addSymptom(symptom)}
                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-teal-50 transition border-b border-slate-50 last:border-b-0"
              >
                <span className="capitalize text-slate-700">
                  {symptom.replace(/_/g, " ")}
                </span>

                <Plus className="w-4 h-4 text-teal-600" />
              </button>
            ))}
          </div>
        ) : (
          <div className="p-6 text-center text-sm text-slate-500">
            No matching symptoms found.
          </div>
        )}
      </div>
    </div>
  );
}


/* ============================================================
   Prediction UI
   ============================================================ */

export function PromptBoxDemo() {
  const [age, setAge] = React.useState("");
  const [selectedSymptoms, setSelectedSymptoms] = React.useState<string[]>(
    []
  );

  const [result, setResult] = React.useState<{
    disease: string;
    confidence: number;
  } | null>(null);

  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  async function handlePrediction() {
    setError("");
    setResult(null);

    const numericAge = Number(age);

    if (!age || numericAge < 1 || numericAge > 120) {
      setError("Please enter a valid age between 1 and 120.");
      return;
    }

    if (selectedSymptoms.length === 0) {
      setError("Please select at least one symptom.");
      return;
    }

    setLoading(true);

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
          data.error ||
            data.detail ||
            "Prediction failed"
        );
      }

      setResult({
        disease: data.disease,
        confidence: Number(data.confidence),
      });
    } catch (err) {
      console.error("Prediction error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while predicting."
      );
    } finally {
      setLoading(false);
    }
  }

  function clearForm() {
    setAge("");
    setSelectedSymptoms([]);
    setResult(null);
    setError("");
  }

  return (
    <section
      className="w-full bg-background dark:bg-[#212121] px-4 py-20"
    >
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-700 mb-4">
            <Sparkles className="w-4 h-4" />
            AI Health Prediction
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white">
            How Can I Help You?
          </h2>

          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Enter your age and select the symptoms you're experiencing.
            Our machine-learning model will analyze the information and
            provide a prediction.
          </p>
        </div>


        {/* Prediction Card */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-xl shadow-slate-200/40">
          <div className="space-y-6">

            {/* Age */}
            <div>
              <label
                htmlFor="prediction-age"
                className="block text-sm font-semibold text-slate-700 mb-2"
              >
                Age
              </label>

              <input
                id="prediction-age"
                type="number"
                min="1"
                max="120"
                value={age}
                onChange={(event) => setAge(event.target.value)}
                placeholder="Enter your age"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-200"
              />
            </div>


            {/* Symptoms */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Symptoms
              </label>

              <SymptomSelector
                selectedSymptoms={selectedSymptoms}
                onChange={setSelectedSymptoms}
              />
            </div>


            {/* Error */}
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            )}


            {/* Predict button */}
            <button
              type="button"
              onClick={handlePrediction}
              disabled={loading}
              className="w-full rounded-xl bg-teal-600 px-6 py-4 text-white font-semibold shadow-lg shadow-teal-200/40 transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing symptoms...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Predict Disease
                </>
              )}
            </button>


            {/* Clear button */}
            {(age || selectedSymptoms.length > 0 || result) && (
              <button
                type="button"
                onClick={clearForm}
                disabled={loading}
                className="w-full rounded-xl border border-slate-200 px-6 py-3 text-slate-600 font-medium hover:bg-slate-50 transition disabled:opacity-50"
              >
                Clear
              </button>
            )}


            {/* Result */}
            {result && (
              <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6 text-center">
                <div className="text-sm font-semibold text-teal-700">
                  Prediction Result
                </div>

                <h3 className="mt-2 text-3xl font-bold text-slate-900">
                  {result.disease}
                </h3>

                <div className="mt-3 text-lg text-slate-700">
                  Confidence:{" "}
                  <span className="font-bold text-teal-700">
                    {(result.confidence * 100).toFixed(1)}%
                  </span>
                </div>

                <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-teal-100">
                  <div
                    className="h-full rounded-full bg-teal-600 transition-all duration-700"
                    style={{
                      width: `${Math.min(
                        result.confidence * 100,
                        100
                      )}%`,
                    }}
                  />
                </div>

                <p className="mt-5 text-xs leading-relaxed text-slate-500">
                  This prediction is for informational purposes only
                  and is not a medical diagnosis. Please consult a
                  qualified healthcare professional for medical advice.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}


/* ============================================================
   Existing Hero Demo
   ============================================================ */

const DemoOne = () => {
  return <Hero1 />;
};

export default DemoOne;