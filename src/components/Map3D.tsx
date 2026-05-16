import { GoogleMap, useJsApiLoader } from "@react-google-maps/api";
import RouteView from "./RouteView";
import GreenOverlay from "./GreenOverlay";

export default function Map3D() {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,

    // ✅ ADD THIS (REQUIRED FOR POLYLINE DECODE)
    libraries: ["geometry"],
  });

  if (!isLoaded) return <p>Loading map…</p>;

  return (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "100%" }}
      center={{ lat: 12.9716, lng: 77.5946 }}
      zoom={14}
    >
      <GreenOverlay />
      <RouteView /> {/* 🔥 This will draw backend route */}
    </GoogleMap>
  );
}
