import { useState } from "react";
import { predictFire, simulateFire } from "../services/api";

export default function Controls({ setPrediction, setSimulation }) {
  const [inputs, setInputs] = useState({
    temperature: 30,
    humidity: 40,
    wind_speed: 10,
    wind_dir: 180,
    grid_size: 20,               // for CA simulation
    steps: 5,                    // CA steps
    ignition_points: [[10, 10]]  // default ignition point
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Update input fields dynamically
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: Number(value)
    }));
  };

  // Call FastAPI predict-and-simulate endpoint
  const handlePredictAndSimulate = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await predictFire(inputs);
      setPrediction(res.data.fire_risk);

      if (res.data.simulation_triggered) {
        setSimulation(res.data.simulation);
      } else {
        setSimulation([]);
      }
    } catch (err) {
      console.error("Prediction failed:", err);
      setError("Failed to fetch data from backend.");
    }
    setLoading(false);
  };

  return (
    <div className="controls">
      <h2>Fire Prediction Controls</h2>

      <div>
        <label>Temperature:</label>
        <input
          type="number"
          name="temperature"
          value={inputs.temperature}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Humidity:</label>
        <input
          type="number"
          name="humidity"
          value={inputs.humidity}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Wind Speed:</label>
        <input
          type="number"
          name="wind_speed"
          value={inputs.wind_speed}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Wind Direction:</label>
        <input
          type="number"
          name="wind_dir"
          value={inputs.wind_dir}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Grid Size:</label>
        <input
          type="number"
          name="grid_size"
          value={inputs.grid_size}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>CA Steps:</label>
        <input
          type="number"
          name="steps"
          value={inputs.steps}
          onChange={handleChange}
        />
      </div>

      <button onClick={handlePredictAndSimulate} disabled={loading}>
        {loading ? "Processing..." : "Predict & Simulate"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
