import { Card, Typography } from "@mui/material";
import dayjs from "dayjs";
import "./HourlyForecast.scss";

function HourlyForecast({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <Card className="forecast-card">
      <Typography variant="h6" component="h3" className="section-title">
        Hourly Forecast
      </Typography>

      <div className="forecast-scroll">
        {data.map((item, index) => (
          <div key={index} className="forecast-item">
            <p>{dayjs(item.dt_txt).format("HH:mm")}</p>

            <img
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
              alt="weather icon"
            />

            <p className="forecast-temp">{Math.round(item.main.temp)}°C</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default HourlyForecast;