from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import requests
from app.model_api import predict_fire
from app.ca_sim import run_simulation

app = FastAPI(
    title="Forest Fire Intelligence API",
    description="API for fire risk prediction and spread simulation.",
    version="1.0"
)

# Configure CORS to allow the frontend to communicate with the backend
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- API Endpoints ---
@app.get("/", tags=["Root"])
def read_root():
    return {"status": "API is running"}

@app.post("/predict", tags=["Prediction"])
def handle_predict(features: dict):
    return predict_fire(features)

@app.post("/simulate", tags=["Simulation"])
def handle_simulate(params: dict):
    simulation_history = run_simulation(params)
    return {"simulation_history": simulation_history}

@app.get("/live-weather", tags=["Live Data"])
def get_live_weather(lat: float, lon: float):
    API_URL = f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,wind_direction_10m"
    try:
        response = requests.get(API_URL, timeout=10)
        response.raise_for_status()
        data = response.json()
        current = data['current']
        return {
            "temp": current.get('temperature_2m'),
            "humidity": current.get('relative_humidity_2m'),
            "wind_speed": current.get('wind_speed_10m'),
            "wind_dir": current.get('wind_direction_10m')
        }
    except requests.exceptions.RequestException as e:
        raise HTTPException(status_code=503, detail=f"Failed to fetch weather data: {e}")
    except KeyError:
        raise HTTPException(status_code=500, detail="Unexpected API response format.")

