import { Polyline } from "@react-google-maps/api";
import { mockGreenSegments } from "../data/mockGreenSegments";
import { getGreenColor } from "../utils/greenIndex";

export default function GreenOverlay() {
  return (
    <>
      {mockGreenSegments.map((seg, i) => (
        <Polyline
          key={i}
          path={seg.path}
          options={{
            strokeColor: getGreenColor(seg.score),
            strokeWeight: 8,
            strokeOpacity: 0.7,
          }}
        />
      ))}
    </>
  );
}
