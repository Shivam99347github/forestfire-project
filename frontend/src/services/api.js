import axios from "axios";

// Create a reusable 'instance' of axios. This is a best practice.
// It allows you to define the base URL and other settings in one place.
// All requests made with this 'API' instance will automatically go to http://127.0.0.1:8000.
const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
  timeout: 15000, // Set a 15-second timeout for requests to prevent them from hanging indefinitely
});

/**
 * Sends weather features to the backend's /predict endpoint.
 * The `export` keyword makes this function available for other files (like App.jsx) to import and use.
 * @param {object} features - An object containing weather data, e.g., { temp, humidity, wind_speed, wind_dir }.
 * @returns {Promise} An axios promise that resolves with the prediction data.
 */
export const predictFire = (features) => {
  return API.post("/predict", features);
};

/**
 * Sends simulation parameters to the backend's /simulate endpoint.
 * @param {object} params - An object containing simulation settings, e.g., { rows, cols, temp, ... }.
 * @returns {Promise} An axios promise that resolves with the simulation history data.
 */
export const simulateFire = (params) => {
  return API.post("/simulate", params);
};

/**
 * Fetches live weather data from the backend's /live-weather endpoint.
 * @param {number} lat - The latitude of the location.
 * @param {number} lon - The longitude of the location.
 * @returns {Promise} An axios promise that resolves with the live weather data.
 */
export const getLiveWeather = (lat, lon) => {
  // Axios automatically converts the 'params' object into URL query parameters.
  // The final request URL will look like: http://127.0.0.1:8000/live-weather?lat=29.8&lon=77.8
  return API.get(`/live-weather`, { params: { lat, lon } });
};

