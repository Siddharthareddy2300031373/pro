// API service for calling Flask backend
const BACKEND_URL = "http://localhost:5000";

export interface BackendAnalysisResult {
  text: string;
  prediction: string;
  risk_level: string;
  confidence: number;
}

export async function analyzeTextViaBackend(text: string): Promise<BackendAnalysisResult> {
  try {
    const response = await fetch(`${BACKEND_URL}/api/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || `HTTP ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Backend API error:", err);
    throw new Error(
      err instanceof Error ? err.message : "Failed to analyze text. Is the backend running on localhost:5000?"
    );
  }
}

export async function fetchPredictionHistory() {
  try {
    const response = await fetch(`${BACKEND_URL}/api/history`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (err) {
    console.error("Failed to fetch history:", err);
    return [];
  }
}
