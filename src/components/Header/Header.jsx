import { AppBar, Toolbar, Typography, Chip, Box } from "@mui/material";
import "./Header.scss";

function Header() {
  return (
    <AppBar position="sticky" elevation={1}>
      <Toolbar className="header-toolbar">
        <Box className="header-left">
          <Typography variant="h6" component="div" className="header-title">
            Weather App
          </Typography>

          <Chip label="OpenWeather + React" size="small" />
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;