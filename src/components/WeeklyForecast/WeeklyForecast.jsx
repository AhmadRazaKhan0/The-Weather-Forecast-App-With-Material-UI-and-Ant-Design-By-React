import { Card, Typography } from "@mui/material";
import dayjs from "dayjs";
import "./WeeklyForecast.scss";

function WeeklyForecast({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <Card className="forecast-card">
      <Typography variant="h6" component="h3" className="section-title">
        5 Day Forecast
      </Typography>

      <div className="weekly-list">
        {data.map((item, index) => (
          <div key={index} className="weekly-item">
            <p className="day-name">{dayjs(item.dt_txt).format("ddd")}</p>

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

export default WeeklyForecast;