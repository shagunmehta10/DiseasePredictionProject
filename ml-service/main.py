from fastapi import FastAPI, Depends, HTTPException, Security
from fastapi.security import APIKeyHeader
from pydantic import BaseModel, Field
import hmac
import joblib
import os
import re
import numpy as np

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")
ENCODER_PATH = os.path.join(BASE_DIR, "label_encoder.pkl")
COLUMNS_PATH = os.path.join(BASE_DIR, "columns.pkl")

API_KEY = os.getenv("ML_API_KEY")
if not API_KEY:
    raise RuntimeError("ML_API_KEY environment variable is not set")

try:
    ml_model = joblib.load(MODEL_PATH)
    label_encoder = joblib.load(ENCODER_PATH)
    model_columns = list(joblib.load(COLUMNS_PATH))
    if not model_columns:
        raise ValueError("The model feature list is empty.")
    if not hasattr(ml_model, "predict") or not hasattr(ml_model, "predict_proba"):
        raise ValueError("The loaded model must support predict and predict_proba.")
    if not hasattr(label_encoder, "inverse_transform"):
        raise ValueError("The loaded label encoder is invalid.")
    print("Successfully loaded ML model and encoders.")
    print(f"Model features: {len(model_columns)}")
    print(f"Diseases: {len(label_encoder.classes_)}")
except Exception as exc:
    raise RuntimeError(f"Could not load ML model files: {exc}") from exc

app = FastAPI(title="Disease Prediction ML API", version="1.1.0")

api_key_header = APIKeyHeader(name="Authorization", auto_error=True)

def verify_api_key(api_key: str = Security(api_key_header)):
    if api_key.startswith("Bearer "):
        api_key = api_key[7:]
    if not hmac.compare_digest(api_key, API_KEY):
        raise HTTPException(status_code=401, detail="Invalid API key")
    return True

class PredictionRequest(BaseModel):
    age: int = Field(..., ge=0, le=120)
    symptoms: list[str] = Field(..., min_length=1, max_length=132)

class PredictionResponse(BaseModel):
    disease: str
    confidence: float

def normalize_symptom(value: str) -> str:
    value = value.strip().lower()
    value = re.sub(r"[\s\-]+", "_", value)
    value = re.sub(r"_+", "_", value)
    return value.strip("_")

normalized_columns = {
    normalize_symptom(column): index
    for index, column in enumerate(model_columns)
}
symptom_names = [str(column) for column in model_columns]

@app.get("/")
def root():
    return {
        "service": "Disease Prediction ML API",
        "status": "online",
        "model_loaded": True,
        "features": len(model_columns),
        "diseases": len(label_encoder.classes_),
    }

@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": True,
        "features": len(model_columns),
        "diseases": len(label_encoder.classes_),
    }

@app.get("/symptoms")
def get_symptoms():
    return {"symptoms": symptom_names}

@app.post("/predict", response_model=PredictionResponse)
def predict_disease(
    request: PredictionRequest,
    api_key: str = Depends(verify_api_key),
):
    normalized_requested = set()
    for symptom in request.symptoms:
        if not symptom or not symptom.strip():
            raise HTTPException(status_code=422, detail="Symptoms cannot be empty.")
        normalized = normalize_symptom(symptom)
        if normalized:
            normalized_requested.add(normalized)

    matched_indices = {
        normalized_columns[name]
        for name in normalized_requested
        if name in normalized_columns
    }
    if not matched_indices:
        raise HTTPException(
            status_code=400,
            detail="None of the provided symptoms are recognized.",
        )

    input_data = np.zeros(len(model_columns), dtype=float)
    for index in matched_indices:
        input_data[index] = 1.0

    try:
        prediction_index = ml_model.predict([input_data])[0]
        disease = str(label_encoder.inverse_transform([prediction_index])[0])
        probabilities = ml_model.predict_proba([input_data])[0]
        confidence = float(np.max(probabilities))
        if not np.isfinite(confidence) or confidence < 0 or confidence > 1:
            raise ValueError("The model returned an invalid confidence score.")
        return {
            "disease": disease,
            "confidence": round(confidence, 4),
        }
    except HTTPException:
        raise
    except Exception as exc:
        # Keep internal model details in server logs, not in public API responses.
        print(f"Prediction failed: {type(exc).__name__}: {exc}")
        raise HTTPException(
            status_code=500,
            detail="The prediction model could not complete this request.",
        ) from exc
