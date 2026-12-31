import { ImageResponse } from "next/og";
import { clinic } from "@/data/clinic";

export const alt = `${clinic.name}, dentist in Kothrud, Pune`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TOOTH_COUNT = 10;

/** Drawn with inline styles because ImageResponse does not run Tailwind. */
export default function OpenGraphImage() {
  const teeth = Array.from({ length: TOOTH_COUNT }, (_, index) => index);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#4a0d35",
          color: "white",
          borderTop: "40px solid #ff9ec4",
          borderBottom: "40px solid #ff9ec4",
        }}
      >
        <div style={{ display: "flex", height: 110 }}>
          {teeth.map((tooth) => (
            <div
              key={tooth}
              style={{ flex: 1, margin: "0 3px", background: "white", borderRadius: "0 0 44px 44px" }}
            />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ fontSize: 80 }}>{clinic.name}</div>
          <div style={{ fontSize: 42, marginTop: 16 }}>Dentist in Kothrud, Pune</div>
        </div>
        <div style={{ display: "flex", height: 110 }}>
          {teeth.map((tooth) => (
            <div
              key={tooth}
              style={{ flex: 1, margin: "0 3px", background: "white", borderRadius: "44px 44px 0 0" }}
            />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
