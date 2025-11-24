import requests

NASA_FIRMS_URL = "https://firms.modaps.eosdis.nasa.gov/api/area/csv/{API_KEY}/{AREA}/{DATE}"

def fetch_fire_data():
    try:
        # Example dummy hotspots
        # In real case, replace URL and use requests.get(NASA_FIRMS_URL, params=...)
        hotspots = [
            {"lat": 23.45, "lon": 78.12, "confidence": 85},
            {"lat": 24.01, "lon": 79.55, "confidence": 92},
        ]
        return hotspots
    except Exception as e:
        return {"error": str(e)}
