import { Card, CardContent, Typography } from "@mui/material";
import { useRouteStore } from "../store/useRouteStore";

export default function ImpactDashboard() {
  const { hasRoute } = useRouteStore();

  if (!hasRoute) return null;

  return (
    <Card>
      <CardContent>
        <Typography variant="h6">🌍 Carbon Impact</Typography>
        <Typography>CO₂ Saved: 3.8 kg</Typography>
        <Typography>📱 Phone charging: 90 days</Typography>
        <Typography>🌳 Trees saved: 2 / week</Typography>
      </CardContent>
    </Card>
  );
}
