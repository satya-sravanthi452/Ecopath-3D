import { useState } from "react";
import { Paper, TextField, Button } from "@mui/material";
import { fetchGreenRoute } from "../service/routeapi";
import { useRouteStore } from "../store/useRouteStore";

export default function RouteSearch() {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [loading, setLoading] = useState(false);

  const setRouteData = useRouteStore((s) => s.setRouteData);

  const handleSearch = async () => {
    try {
      setLoading(true);
      console.log("🚀 Fetching route...");

      const data = await fetchGreenRoute(origin, destination);
      console.log("✅ Backend response:", data);

      // 🔍 SAFETY CHECK
      if (!data?.selected_route?.polyline) {
        console.error("❌ Polyline missing in backend response");
        return;
      }

      // ✅ Decode polyline
      const decodedPath =
        window.google.maps.geometry.encoding.decodePath(
          data.selected_route.polyline
        );

      const coords = decodedPath.map((p) => ({
        lat: p.lat(),
        lng: p.lng(),
      }));

      console.log("📍 Decoded coords:", coords);

      // ✅ STORE EVERYTHING IN ZUSTAND
      setRouteData(
        coords,
        data.selected_route.greenIndex / 100,
        data // 👈 FULL backend response
      );

      console.log("🧠 Route data saved to store");

    } catch (err) {
      console.error("❌ Error fetching route:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper sx={{ p: 2, width: 360 }}>
      <TextField
        fullWidth
        label="From"
        value={origin}
        onChange={(e) => setOrigin(e.target.value)}
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        label="To"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        sx={{ mb: 2 }}
      />

      <Button
        fullWidth
        variant="contained"
        onClick={handleSearch}
        disabled={loading}
      >
        {loading ? "Finding route..." : "Find Green Route"}
      </Button>
    </Paper>
  );
}
