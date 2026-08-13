"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

/**
 * Frontend Component: Renders the UI and sends data to Next.js API
 */
export function PredictionForm() {
  const [age, setAge] = useState("")
  const [symptom, setSymptom] = useState("")
  const [result, setResult] = useState<{ disease: string; confidence: number } | null>(null)
  const [loading, setLoading] = useState(false)

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      // Call our Next.js API Route (which then calls the ML service securely)
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          age: parseInt(age),
          symptoms: symptom.split(",").map(s => s.trim())
        })
      })

      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error("Error fetching prediction:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-xl shadow-teal-900/5 border border-slate-100 dark:border-slate-800">
      <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Run Health Prediction</h2>
      
      <form onSubmit={handlePredict} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1 text-slate-600 dark:text-slate-300">Age</label>
          <input 
            type="number" 
            value={age} 
            onChange={(e) => setAge(e.target.value)}
            className="w-full border border-slate-200 dark:border-slate-700 bg-transparent rounded-xl p-3 focus:ring-2 focus:ring-teal-500 outline-none transition"
            placeholder="e.g. 35"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1 text-slate-600 dark:text-slate-300">Symptoms (comma separated)</label>
          <input 
            type="text" 
            value={symptom} 
            onChange={(e) => setSymptom(e.target.value)}
            className="w-full border border-slate-200 dark:border-slate-700 bg-transparent rounded-xl p-3 focus:ring-2 focus:ring-teal-500 outline-none transition"
            placeholder="e.g. headache, fever"
            required
          />
        </div>
        
        <Button type="submit" disabled={loading} className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-xl h-12 text-md mt-2 shadow-md shadow-teal-200 dark:shadow-none">
          {loading ? "Analyzing Data..." : "Get Prediction Result"}
        </Button>
      </form>

      {result && (
        <div className="mt-8 p-5 bg-teal-50 dark:bg-teal-900/20 rounded-2xl text-teal-900 dark:text-teal-100 border border-teal-100 dark:border-teal-800/30 animate-in fade-in slide-in-from-bottom-2">
          <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Diagnosis Complete
          </h3>
          <div className="space-y-1">
            <p className="flex justify-between">
              <span className="text-teal-600 dark:text-teal-400">Condition:</span> 
              <span className="font-bold">{result.disease}</span>
            </p>
            <p className="flex justify-between">
              <span className="text-teal-600 dark:text-teal-400">Confidence:</span> 
              <span className="font-bold">{(result.confidence * 100).toFixed(0)}%</span>
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
