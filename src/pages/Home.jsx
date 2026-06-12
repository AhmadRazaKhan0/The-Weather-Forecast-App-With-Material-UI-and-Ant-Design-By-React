import { useState } from "react";
import { Container, Box, Typography } from "@mui/material";

import Header from "../components/Header/Header";
import SearchBar from "../components/SearchBar/SearchBar";
import CurrentWeather from "../components/CurrentWeather/CurrentWeather";
import WeatherDetails from "../components/WeatherDetails/WeatherDetails";
import HourlyForecast from "../components/HourlyForecast/HourlyForecast";
import WeeklyForecast from "../components/WeeklyForecast/WeeklyForecast";
import AQI from "../components/AQI/AQI";
import Loading from "../components/Loading/Loading";
import ErrorMessage from "../components/ErrorMessage/ErrorMessage";
import EmptyState from "../components/EmptyState/EmptyState";
import RecentSearches from "../components/RecentSearches/RecentSearches";
import ThemeToggle from "../components/ThemeToggle";

import {
  getWeatherByCity,
  getWeatherByCoords,
  getForecastByCity,
  getForecastByCoords,
  getAQI,
} from "../services/weatherApi";

import {
  getHourlyForecast,
  getDailyForecast,
} from "../utils/formatForecast";

import { saveCity } from "../utils/recentSearches";

function Home() {
  const [weather, setWeather] = useState(null);
  const [hourly, setHourly] = useState([]);
  const [weekly, setWeekly] = useState([]);
  const [aqi, setAqi] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadWeatherData({ weatherData, forecastData, aqiData, cityName }) {
    setWeather(weatherData);
    setHourly(getHourlyForecast(forecastData.list));
    setWeekly(getDailyForecast(forecastData.list));
    setAqi(aqiData);

    if (cityName) {
      saveCity(cityName);
    }
  }

  async function fetchByCity(city) {
    try {
      setLoading(true);
      setError("");

      const weatherData = await getWeatherByCity(city);
      const forecastData = await getForecastByCity(city);
      const aqiData = await getAQI(weatherData.coord.lat, weatherData.coord.lon);

      await loadWeatherData({
        weatherData,
        forecastData,
        aqiData,
        cityName: city,
      });
    } catch (err) {
      setWeather(null);
      setHourly([]);
      setWeekly([]);
      setAqi(null);
      setError("City not found. Please enter a valid city name.");
    } finally {
      setLoading(false);
    }
  }

  async function fetchByLocation() {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported in this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          setLoading(true);
          setError("");

          const { latitude, longitude } = position.coords;

          const weatherData = await getWeatherByCoords(latitude, longitude);
          const forecastData = await getForecastByCoords(latitude, longitude);
          const aqiData = await getAQI(latitude, longitude);

          await loadWeatherData({
            weatherData,
            forecastData,
            aqiData,
            cityName: weatherData.name,
          });
        } catch (err) {
          setWeather(null);
          setHourly([]);
          setWeekly([]);
          setAqi(null);
          setError("Could not fetch weather for your current location.");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Location permission denied.");
      }
    );
  }

  return (
    <>
      <Header />
      <ThemeToggle />

      <Container maxWidth="md" className="home-page">
        <Box className="hero">
          <Typography variant="h3" component="h1" className="hero-title">
            Weather Dashboard
          </Typography>

          <Typography variant="body1" color="text.secondary">
            Search any city or use your current location.
          </Typography>
        </Box>

        <SearchBar onSearch={fetchByCity} onLocation={fetchByLocation} />

        <RecentSearches onSelect={fetchByCity} />

        {loading && <Loading />}

        {!loading && error && (
          <ErrorMessage
            message={error}
            onRetry={() => setError("")}
          />
        )}

        {!loading && !error && !weather && <EmptyState />}

        {weather && !loading && !error && (
          <>
            <CurrentWeather data={weather} />
            <WeatherDetails data={weather} />
            <HourlyForecast data={hourly} />
            <WeeklyForecast data={weekly} />
            <AQI data={aqi} />
          </>
        )}
      </Container>
    </>
  );
}

export default Home;