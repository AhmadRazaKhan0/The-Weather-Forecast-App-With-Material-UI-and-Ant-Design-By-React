import { Card, Typography, Chip, Box } from "@mui/material";
import { getAqiLabel } from "../../utils/formatForecast";
import "./AQI.scss";

function AQI({ data }) {
  if (!data || !data.list || !data.list.length) return null;

  const level = data.list[0].main.aqi;
  const label = getAqiLabel(level);

  return (
    <Card className="aqi-card">
      <Typography variant="h6" component="h3" className="section-title">
        Air Quality Index
      </Typography>

      <Box className="aqi-content">
        <Chip label={label} color="primary" />
        <p>
          AQI Level: <strong>{level}</strong>
        </p>
      </Box>
    </Card>
  );
}

export default AQI;