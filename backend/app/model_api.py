import joblib
import numpy as np
import os

# Build a robust path to the model file
MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'models', 'rf_model.joblib')

try:
    model = joblib.load(MODEL_PATH)
    print("RandomForest model loaded successfully.")
except FileNotFoundError:
    print(f"FATAL ERROR: Model file not found at {MODEL_PATH}")
    print("Please run the training script: python backend/training/train.py")
    model = None

def predict_fire(features: dict) -> dict:
    """
    Predicts fire risk based on input weather features.
    """
    if model is None:
        return {"error": "Model not loaded. Check server logs."}

    try:
        # Ensure the order of features matches the training script
        feature_values = [
            features["temp"],
            features["humidity"],
            features["wind_speed"],
            features["wind_dir"]
        ]

        X = np.array([feature_values])
        prediction = model.predict(X)
        probability = model.predict_proba(X)[0][1] # Probability for the 'fire' class (1)

        return {
            "fire_risk_prediction": int(prediction[0]),
            "fire_risk_probability": float(probability)
        }
    except KeyError as e:
        return {"error": f"Missing feature in input data: {e}"}
    except Exception as e:
        return {"error": f"An error occurred during prediction: {e}"}
    