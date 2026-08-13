from fastapi import FastAPI, Depends, HTTPException, Security
from fastapi.security import APIKeyHeader
from pydantic import BaseModel, Field
import joblib
import os
import re
import numpy as np


# ============================================================
# Configuration
# ============================================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")
ENCODER_PATH = os.path.join(BASE_DIR, "label_encoder.pkl")
COLUMNS_PATH = os.path.join(BASE_DIR, "columns.pkl")

API_KEY = os.getenv("ML_API_KEY")

if not API_KEY:
    raise RuntimeError("ML_API_KEY environment variable is not set")


# ============================================================
# Load trained ML artifacts
# ============================================================

try:
    ml_model = joblib.load(MODEL_PATH)
    label_encoder = joblib.load(ENCODER_PATH)
    model_columns = joblib.load(COLUMNS_PATH)

    print("Successfully loaded ML model and encoders.")
    print(f"Model features: {len(model_columns)}")
    print(f"Diseases: {len(label_encoder.classes_)}")

except Exception as e:
    raise RuntimeError(
        f"Could not load ML model files: {e}"
    )


# ============================================================
# FastAPI
# ============================================================

app = FastAPI(
    title="Disease Prediction ML API",
    version="1.0.0"
)


# ============================================================
# Authentication
# ============================================================

api_key_header = APIKeyHeader(
    name="Authorization",
    auto_error=True
)


def verify_api_key(
    api_key: str = Security(api_key_header)
):
    if api_key.startswith("Bearer "):
        api_key = api_key[7:]

    if api_key != API_KEY:
        raise HTTPException(
            status_code=403,
            detail="Invalid API key"
        )

    return api_key


# ============================================================
# Request / Response models
# ============================================================

class PredictionRequest(BaseModel):
    age: int = Field(..., ge=0, le=120)
    symptoms: list[str] = Field(..., min_length=1)


class PredictionResponse(BaseModel):
    disease: str
    confidence: float


# ============================================================
# Symptom normalization
# ============================================================

def normalize_symptom(value: str) -> str:
    """
    Converts symptoms into a consistent format.

    Examples:
        "Skin Rash" -> "skin_rash"
        "skin rash" -> "skin_rash"
        " itching " -> "itching"
    """

    value = value.strip().lower()

    # Replace spaces and unusual separators with underscores
    value = re.sub(r"[\s\-]+", "_", value)

    # Remove duplicate underscores
    value = re.sub(r"_+", "_", value)

    # Remove leading/trailing underscores
    value = value.strip("_")

    return value


# Create normalized mapping once when API starts.

normalized_columns = {
    normalize_symptom(column): column
    for column in model_columns
}


# ============================================================
# Health check
# ============================================================

@app.get("/")
def root():
    return {
        "service": "Disease Prediction ML API",
        "status": "online",
        "model_loaded": True,
        "features": len(model_columns),
        "diseases": len(label_encoder.classes_)
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": True
    }
@app.get("/symptoms")
def get_symptoms():
    return {
        "symptoms": model_columns
    }


# ============================================================
# Prediction
# ============================================================

@app.post(
    "/predict",
    response_model=PredictionResponse
)
def predict_disease(
    request: PredictionRequest,
    api_key: str = Depends(verify_api_key)
):

    # Normalize incoming symptoms
    requested_symptoms = {
        normalize_symptom(symptom)
        for symptom in request.symptoms
    }

    # Create zero-filled feature vector
    input_data = np.zeros(
        len(model_columns),
        dtype=float
    )

    matched_symptoms = []

    # Activate matching model features
    for normalized_name in requested_symptoms:

        if normalized_name in normalized_columns:

            original_column = normalized_columns[
                normalized_name
            ]

            index = model_columns.index(
                original_column
            )

            input_data[index] = 1

            matched_symptoms.append(
                original_column
            )

    # Reject completely unknown symptoms
    if not matched_symptoms:
        raise HTTPException(
            status_code=400,
            detail="None of the provided symptoms are recognized."
        )

    try:

        # Make prediction
        prediction_index = ml_model.predict(
            [input_data]
        )[0]

        disease = label_encoder.inverse_transform(
            [prediction_index]
        )[0]

        # Probability
        probabilities = ml_model.predict_proba(
            [input_data]
        )[0]

        confidence = float(
            np.max(probabilities)
        )

        return {
            "disease": disease,
            "confidence": round(confidence, 4)
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(e)}"
        )


# ============================================================
# Run:
#
# python -m uvicorn main:app --reload --port 8000
# ============================================================