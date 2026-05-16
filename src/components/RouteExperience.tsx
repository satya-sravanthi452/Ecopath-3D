import { Card, CardContent, Typography, LinearProgress } from "@mui/material";
import { useRouteStore } from "../store/useRouteStore";

export default function RouteExperience() {
  const { hasRoute, greenScore } = useRouteStore();

  if (!hasRoute) return null;

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">🌿 Route Experience</Typography>

        <Typography variant="body2">Shade Level</Typography>
        <LinearProgress value={greenScore * 100} variant="determinate" />

        <Typography variant="body2">Air Quality: 🌬️ Good</Typography>
        <Typography variant="body2">Walking Comfort: 😊 High</Typography>
      </CardContent>
    </Card>
  );
}
