import { Card, CardContent, Typography, Divider, Box } from "@mui/material";
import "./CurrentWeather.scss";

function CurrentWeather({ data }) {
  if (!data) return null;

  const iconCode = data.weather?.[0]?.icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

  return (
    <Card className="weather-card">
      <CardContent>
        <Box className="weather-top">
          <Box>
            <Typography variant="h5" component="h2" className="city-name">
              {data.name}, {data.sys?.country}
            </Typography>

            <Typography variant="body1" color="text.secondary">
              {data.weather?.[0]?.main} • {data.weather?.[0]?.description}
            </Typography>
          </Box>

          <img src={iconUrl} alt="weather icon" className="weather-icon" />
        </Box>

        <Typography variant="h2" className="temperature">
          {Math.round(data.main?.temp)}°C
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Feels like {Math.round(data.main?.feels_like)}°C
        </Typography>

        <Divider sx={{ my: 2 }} />

        <div className="weather-info">
          <p><strong>Humidity:</strong> {data.main?.humidity}%</p>
          <p><strong>Pressure:</strong> {data.main?.pressure} hPa</p>
          <p><strong>Wind:</strong> {data.wind?.speed} m/s</p>
          <p><strong>Visibility:</strong> {data.visibility} m</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default CurrentWeather;