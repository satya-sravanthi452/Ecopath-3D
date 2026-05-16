import Map3D from "./components/Map3D";
import SidePanel from "./components/SidePanel";

export default function App() {
  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      <Map3D />
      <SidePanel />
      
    </div>
  );
}
