import { Paper, TextField, Button } from "@mui/material";

export default function RouteInputs() {
  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <TextField
        fullWidth
        label="From"
        placeholder="Current location"
        sx={{ mb: 2 }}
      />
      <TextField
        fullWidth
        label="To"
        placeholder="Enter destination"
        sx={{ mb: 2 }}
      />
      <Button fullWidth variant="contained">
        Find Green Route
      </Button>
    </Paper>
  );
}
