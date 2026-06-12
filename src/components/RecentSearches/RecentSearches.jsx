import { Card, Chip, Typography } from "@mui/material";
import { getCities } from "../../utils/recentSearches";
import "./RecentSearches.scss";

function RecentSearches({ onSelect }) {
  const cities = getCities();

  if (!cities.length) return null;

  return (
    <Card className="recent-card">
      <Typography variant="h6" component="h3" className="section-title">
        Recent Searches
      </Typography>

      <div className="recent-list">
        {cities.map((city, index) => (
          <Chip
            key={index}
            label={city}
            onClick={() => onSelect(city)}
            clickable
          />
        ))}
      </div>
    </Card>
  );
}

export default RecentSearches;