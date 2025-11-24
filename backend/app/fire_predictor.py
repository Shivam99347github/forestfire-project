import joblib
import numpy as np

# Load model
model = joblib.load("models/random_forest.pkl")

def predict_fire(temp, humidity, wind_speed, wind_dir):
    features = np.array([[temp, humidity, wind_speed, wind_dir]])
    prediction = model.predict(features)
    return int(prediction[0])
