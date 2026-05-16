import { ToggleButtonGroup, ToggleButton, Paper } from "@mui/material";
import { useRouteStore } from "../store/useRouteStore";

export default function TimeSelector() {
  const { timeOfDay, setTimeOfDay } = useRouteStore();

  return (
    <Paper sx={{ p: 1, mb: 2 }}>
      <ToggleButtonGroup
        value={timeOfDay}
        exclusive
        fullWidth
        onChange={(_, v) => v && setTimeOfDay(v)}
      >
        <ToggleButton value="morning">🌅 Morning</ToggleButton>
        <ToggleButton value="afternoon">🌞 Afternoon</ToggleButton>
        <ToggleButton value="evening">🌙 Evening</ToggleButton>
      </ToggleButtonGroup>
    </Paper>
  );
}
