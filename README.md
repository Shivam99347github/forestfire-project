Forest Fire Prediction and Simulation ProjectThis project provides a complete system for predicting the risk of forest fires and simulating their spread using a machine learning model and a Cellular Automaton. The application features a web-based interface with an interactive map centered on Uttarakhand, India.✨ FeaturesLive Weather Data: Click on the map to fetch real-time weather data for that location.ML-Powered Prediction: Uses a RandomForestClassifier to predict fire risk probability.Realistic Simulation: Fire spread logic dynamically incorporates wind speed, direction, and humidity.Interactive Map Visualization: The simulation is rendered as an overlay on a Leaflet map.Modern Web Interface: Built with React and Vite, styled with plain CSS.Decoupled Architecture: Python FastAPI backend with a React frontend.🛠️ Tech StackBackend: FastAPI, Scikit-learn, NumPy, UvicornFrontend: React, Vite, Leaflet, React-Leaflet, Axios🚀 Getting StartedPrerequisitesPython 3.8+Node.js 18+1. Backend Setup# Navigate to the backend folder
cd backend

# Create and activate a virtual environment
# On Windows: python -m venv venv && venv\Scripts\activate
# On macOS/Linux: python3 -m venv venv && source venv/bin/activate
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r app/requirements.txt
2. Train the ModelFrom the project's root directory (forestfire-project/), run the training script.# Make sure your virtual environment is active
python backend/training/train.py
This creates the rf_model.joblib file in backend/models/.3. Run the Backend Server# Navigate to the backend folder
cd backend

# Start the server
uvicorn app.main:app --reload
The backend will run on http://127.0.0.1:8000.4. Frontend SetupOpen a new terminal for the frontend.# Navigate to the frontend folder
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
The frontend will run on http://localhost:5173.5. Using the ApplicationOpen http://localhost:5173 in your browser.Click on the map to fetch live weather data.Click "Predict Risk" to see the model's prediction.Click "Simulate Spread" to watch the fire simulation on the map.