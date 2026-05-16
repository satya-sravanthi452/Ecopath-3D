import { Box, Typography } from "@mui/material";
import RouteSearch from "./RouteSearch";
import TimeSelector from "./TimeSelector";
import RouteExperience from "./RouteExperience";
import ImpactDashboard from "./ImpactDashboard";

export default function SidePanel() {
  return (
    <Box
      sx={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 360,
        height: "100vh",
        bgcolor: "background.paper",
        p: 2,
        boxShadow: 4,
        overflowY: "auto",
      }}
    >
      <Typography variant="h6" gutterBottom>
        🌱 EcoPath 3D
      </Typography>

      <RouteSearch />
      <TimeSelector />
      <RouteExperience />
      <ImpactDashboard />
    </Box>
  );
}
