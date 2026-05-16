import { Paper, TextField, Button, Typography } from "@mui/material";
import { useState } from "react";
import { useRouteStore } from "../store/useRouteStore";

export default function GeminiPanel() {
  const [query, setQuery] = useState("");
  const [reply, setReply] = useState("");
  const { setGreenMode } = useRouteStore();

  const askGemini = () => {
    setGreenMode(true);
    setReply(
      "I found a greener route with more shade and lower air pollution."
    );
  };

  return (
    <Paper
      elevation={5}
      sx={{
        position: "absolute",
        top: 16,
        right: 16,
        width: 320,
        p: 2,
      }}
    >
      <Typography variant="h6">🌱 Eco Assistant</Typography>

      <TextField
        fullWidth
        label="Ask for green route"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        sx={{ mt: 2 }}
      />

      <Button
        fullWidth
        variant="contained"
        sx={{ mt: 2 }}
        onClick={askGemini}
      >
        Find Route
      </Button>

      <Typography sx={{ mt: 2 }} variant="body2">
        {reply}
      </Typography>
    </Paper>
  );
}
