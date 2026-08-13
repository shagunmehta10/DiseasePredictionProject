const ML_BASE_URL = process.env.ML_SERVICE_URL ?? 'http://localhost:8000'
 
export async function getPrediction(input: Record<string, unknown>) {
  const res = await fetch(`${ML_BASE_URL}/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  if (!res.ok) throw new Error(`ML service error: ${res.status}`)
  return res.json() as Promise<{ prediction: string; confidence: number }>
}
