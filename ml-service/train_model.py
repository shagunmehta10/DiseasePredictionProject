import pandas as pd
import joblib

from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score


DATA_FILE = "disease_symptoms.csv"

MODEL_FILE = "model.pkl"
ENCODER_FILE = "label_encoder.pkl"
COLUMNS_FILE = "columns.pkl"


print("Loading dataset...")

df = pd.read_csv(DATA_FILE)

print(f"Dataset shape: {df.shape}")

# Remove accidental unnamed columns, if any
df = df.loc[:, ~df.columns.str.contains("^Unnamed")]

# Clean column names
df.columns = df.columns.str.strip()

# Make sure prognosis exists
if "prognosis" not in df.columns:
    raise ValueError("Dataset does not contain a 'prognosis' column.")

print(f"Number of diseases: {df['prognosis'].nunique()}")

# Separate features and target
X = df.drop(columns=["prognosis"])
y = df["prognosis"].astype(str).str.strip()

# Make sure all symptom columns are numeric
X = X.apply(pd.to_numeric, errors="coerce").fillna(0)

print(f"Number of symptoms/features: {X.shape[1]}")

# Encode disease names
label_encoder = LabelEncoder()
y_encoded = label_encoder.fit_transform(y)

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y_encoded,
    test_size=0.20,
    random_state=42,
    stratify=y_encoded
)

print("Training Random Forest...")

model = RandomForestClassifier(
    n_estimators=300,
    random_state=42,
    n_jobs=-1,
    class_weight="balanced"
)

model.fit(X_train, y_train)

# Evaluate
y_pred = model.predict(X_test)

accuracy = accuracy_score(y_test, y_pred)

print(f"Validation accuracy: {accuracy:.4f}")

# Save everything required by the API
joblib.dump(model, MODEL_FILE)
joblib.dump(label_encoder, ENCODER_FILE)
joblib.dump(list(X.columns), COLUMNS_FILE)

print()
print("Training completed successfully!")
print(f"Saved: {MODEL_FILE}")
print(f"Saved: {ENCODER_FILE}")
print(f"Saved: {COLUMNS_FILE}")