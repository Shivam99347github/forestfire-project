import { useState, useEffect, useRef, useCallback } from "react";
import { predictFire, simulateFire, getLiveWeather } from "./services/api";
import MapView from "./components/MapView";
import { FaWind, FaTint, FaCompass, FaThermometerHalf, FaMapMarkerAlt } from "react-icons/fa";
import './App.css';

const ANIMATION_SPEED_MS = 100;

const FOREST_AREAS = [
  { name: "Dehradun Forest Division", lat: 30.3165, lng: 78.0322 },
  { name: "Jim Corbett National Park", lat: 29.5300, lng: 78.7747 },
  { name: "Rajaji National Park", lat: 30.0577, lng: 78.0488 },
  { name: "Nanda Devi National Park", lat: 30.4100, lng: 79.7100 },
  { name: "Binsar Wildlife Sanctuary", lat: 29.7100, lng: 79.7500 },
  { name: "Tehri Forest Division", lat: 30.3800, lng: 78.4800 },
];

export default function App() {
  const [predictionResult, setPredictionResult] = useState(null);
  const [simulationHistory, setSimulationHistory] = useState([]);
  const [currentSimFrame, setCurrentSimFrame] = useState(0);
  const [appState, setAppState] = useState("loading");
  const [gridOrigin, setGridOrigin] = useState(null);
  const [simulationStartPoint, setSimulationStartPoint] = useState(null);
  const [statusMessage, setStatusMessage] = useState("Initializing...");
  const [selectedArea, setSelectedArea] = useState(FOREST_AREAS[0].name);
  const simIntervalRef = useRef(null);

  const [inputs, setInputs] = useState({ temp: 28, humidity: 55, wind_speed: 12, wind_dir: 180 });

  const fetchWeatherDataForArea = useCallback(async (areaName) => {
    const area = FOREST_AREAS.find(a => a.name === areaName);
    if (!area) {
      console.error("Selected area not found");
      setStatusMessage("Error: Selected area is invalid.");
      return;
    }

    setAppState("loading");
    setStatusMessage(`Fetching live weather for ${area.name}...`);
    setGridOrigin({ lat: area.lat, lng: area.lng });
    setSimulationStartPoint({ lat: area.lat, lng: area.lng });
    setPredictionResult(null);

    try {
      const { data } = await getLiveWeather(area.lat, area.lng);
      if (data && data.temp !== null) {
        setInputs(data);
        setStatusMessage(`Weather for ${area.name} loaded. Ready to predict or simulate.`);
      } else {
        throw new Error("Invalid weather data received.");
      }
    } catch (apiError) {
      console.error("Weather API fetch error:", apiError);
      setStatusMessage(`Could not fetch live weather for ${area.name}. Using default values.`);
    } finally {
      setAppState("idle");
    }
  }, []);

  useEffect(() => {
    fetchWeatherDataForArea(selectedArea);
  }, [fetchWeatherDataForArea]);

  const handleAreaChange = (e) => {
    const newAreaName = e.target.value;
    setSelectedArea(newAreaName);
    fetchWeatherDataForArea(newAreaName);
  };

  const handleInputChange = (e) => {
    setInputs(prev => ({ ...prev, [e.target.name]: Number(e.target.value) }));
  };

  const handleMapClick = useCallback(async (latlng) => {
    if (appState === 'loading' || appState === 'simulating') return;
    setAppState("loading");
    setStatusMessage("Fetching live weather for selected point...");
    setPredictionResult(null);
    setGridOrigin(latlng);
    setSimulationStartPoint(latlng);
    setSelectedArea("Custom Location");

    try {
      const { data } = await getLiveWeather(latlng.lat, latlng.lng);
      setInputs(data);
      setStatusMessage("Weather data loaded for custom point.");
    } catch (error) {
      console.error("Weather fetch error:", error);
      setStatusMessage("Could not fetch weather for this point.");
    } finally {
      setAppState("idle");
    }
  }, [appState]);

  const handlePredict = async () => {
    setAppState("loading");
    setPredictionResult(null);
    setStatusMessage("Running prediction model...");
    try {
      const { data } = await predictFire(inputs);
      setPredictionResult(data);
      setStatusMessage(null);
    } catch (error) {
      console.error("Prediction error:", error);
      setStatusMessage("Prediction failed. Please try again.");
    } finally {
      setAppState("idle");
    }
  };

  const handleSimulate = async () => {
    if (!gridOrigin) {
      setStatusMessage("Please select an area to set a starting point first.");
      return;
    }
    setAppState("simulating");
    setSimulationHistory([]);
    setCurrentSimFrame(0);
    setPredictionResult(null);
    setStatusMessage("Running fire spread simulation...");
    try {
      const params = { ...inputs, rows: 50, cols: 50, steps: 100 };
      const { data } = await simulateFire(params);
      setSimulationHistory(data.simulation_history);
    } catch (error) {
      console.error("Simulation error:", error);
      setStatusMessage("Simulation failed. Please try again.");
      setAppState("idle");
    }
  };

  useEffect(() => {
    if (appState === "simulating" && simulationHistory.length > 0) {
      simIntervalRef.current = setInterval(() => {
        setCurrentSimFrame(prevFrame => {
          if (prevFrame >= simulationHistory.length - 1) {
            clearInterval(simIntervalRef.current);
            setAppState("finished");
            setStatusMessage("Simulation finished.");
            return prevFrame;
          }
          return prevFrame + 1;
        });
      }, ANIMATION_SPEED_MS);
    }
    return () => clearInterval(simIntervalRef.current);
  }, [appState, simulationHistory]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Forest Fire Intelligence System</h1>
        <p className="subtitle">An interactive tool for fire risk prediction and spread simulation in Uttarakhand.</p>
      </header>
      
      <div className="main-content">
        <aside className="controls-panel">
          <h2>Dashboard</h2>
          
          <div className="input-group">
            <label><FaMapMarkerAlt /> Select Forest Area</label>
            <select value={selectedArea} onChange={handleAreaChange} disabled={appState === 'loading'}>
              {FOREST_AREAS.map(area => (
                <option key={area.name} value={area.name}>{area.name}</option>
              ))}
               <option value="Custom Location" disabled>Custom Location</option>
            </select>
          </div>
          
          <div className="input-group">
            <label><FaThermometerHalf /> Temperature (°C)</label>
            <input type="number" name="temp" value={inputs.temp} onChange={handleInputChange} />
          </div>
          <div className="input-group">
            <label><FaTint /> Humidity (%)</label>
            <input type="number" name="humidity" value={inputs.humidity} onChange={handleInputChange} />
          </div>
          <div className="input-group">
            <label><FaWind /> Wind Speed (km/h)</label>
            <input type="number" name="wind_speed" value={inputs.wind_speed} onChange={handleInputChange} />
          </div>
          <div className="input-group">
            <label><FaCompass /> Wind Direction (°)</label>
            <input type="number" name="wind_dir" value={inputs.wind_dir} onChange={handleInputChange} />
          </div>
          <div className="button-group">
            <button onClick={handlePredict} disabled={appState !== 'idle'} className="button predict-btn">Predict Risk</button>
            <button onClick={handleSimulate} disabled={appState !== 'idle'} className="button simulate-btn">
              {appState === 'simulating' ? 'Simulating...' : 'Simulate Spread'}
            </button>
          </div>
          
          {predictionResult ? (
            <div className={`status-message ${predictionResult.fire_risk_prediction === 1 ? 'high-risk' : 'low-risk'}`}>
              <strong>Prediction: {predictionResult.fire_risk_prediction === 1 ? 'High Risk' : 'Low Risk'}</strong><br/>
              <small>Confidence Score: {(predictionResult.fire_risk_probability * 100).toFixed(1)}%</small>
            </div>
          ) : (
            statusMessage && <div className="status-message info">{statusMessage}</div>
          )}
        </aside>

        <main className="map-view-container">
          <MapView
            simulationGrid={simulationHistory[currentSimFrame]}
            onMapClick={handleMapClick}
            gridOrigin={gridOrigin}
            simulationStartPoint={simulationStartPoint}
          />
        </main>
      </div>

      {/* NEW FOOTER SECTION */}
      <footer className="app-footer">
        <p>&copy; 2025 Forest Fire Intelligence System. All Rights Reserved.</p>
        <p className="footer-disclaimer">
          This is a demonstration project. Predictions and simulations are based on public weather data and a custom model, and should not be used for real-world decision-making.
        </p>
      </footer>
    </div>
  );
}

