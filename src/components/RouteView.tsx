import { Paper, Typography, Divider } from "@mui/material";
import { useRouteStore } from "../store/useRouteStore";

export default function RouteView() {
  const { routeMeta } = useRouteStore();

  if (!routeMeta) {
    return (
      <Paper sx={{ p: 2 }}>
        <Typography variant="body2">
          Find a route to see details 🌱
        </Typography>
      </Paper>
    );
  }

  const { selected_route, air_quality, explanation } = routeMeta;

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6">🌿 Green Route Summary</Typography>

      <Divider sx={{ my: 1 }} />

      <Typography>
        <strong>Distance:</strong>{" "}
        {(selected_route.distanceMeters / 1000).toFixed(2)} km
      </Typography>

      <Typography>
        <strong>Duration:</strong> {selected_route.duration}
      </Typography>

      <Typography>
        <strong>Green Index:</strong> {selected_route.greenIndex}/100
      </Typography>

      <Typography>
        <strong>AQI:</strong> {air_quality?.aqi}
      </Typography>

      <Divider sx={{ my: 1 }} />

      <Typography variant="body2">{explanation}</Typography>
    </Paper>
  );
}
