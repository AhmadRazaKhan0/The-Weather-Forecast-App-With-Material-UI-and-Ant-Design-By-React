import axios from "axios";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

function buildUrl(path, params = {}) {
  if (!API_KEY) {
    throw new Error("OpenWeather API key is missing in .env file.");
  }

  const searchParams = new URLSearchParams({
    appid: API_KEY,
    units: "metric",
    ...params,
  });

  return `${BASE_URL}/${path}?${searchParams.toString()}`;
}

export async function getWeatherByCity(city) {
  const response = await axios.get(
    buildUrl("weather", { q: city })
  );
  return response.data;
}

export async function getWeatherByCoords(lat, lon) {
  const response = await axios.get(
    buildUrl("weather", { lat, lon })
  );
  return response.data;
}

export async function getForecastByCity(city) {
  const response = await axios.get(
    buildUrl("forecast", { q: city })
  );
  return response.data;
}

export async function getForecastByCoords(lat, lon) {
  const response = await axios.get(
    buildUrl("forecast", { lat, lon })
  );
  return response.data;
}

export async function getAQI(lat, lon) {
  if (!API_KEY) {
    throw new Error("OpenWeather API key is missing in .env file.");
  }

  const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`;
  const response = await axios.get(url);
  return response.data;
}