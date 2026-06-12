import { Card, Typography, Box } from "@mui/material";
import { formatTime } from "../../utils/formatTime";
import "./WeatherDetails.scss";

function WeatherDetails({ data }) {
  if (!data) return null;

  return (
    <Card className="details-card">
      <Typography variant="h6" component="h3" className="section-title">
        Weather Details
      </Typography>

      <Box className="details-grid">
        <p><strong>Humidity:</strong> {data.main?.humidity}%</p>
        <p><strong>Pressure:</strong> {data.main?.pressure} hPa</p>
        <p><strong>Wind Speed:</strong> {data.wind?.speed} m/s</p>
        <p><strong>Visibility:</strong> {data.visibility} m</p>
        <p><strong>Clouds:</strong> {data.clouds?.all}%</p>
        <p><strong>Sunrise:</strong> {formatTime(data.sys?.sunrise)}</p>
        <p><strong>Sunset:</strong> {formatTime(data.sys?.sunset)}</p>
      </Box>
    </Card>
  );
}

export default WeatherDetails;