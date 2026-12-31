import { ImageResponse } from "next/og";
import { clinic } from "@/data/clinic";

export const alt = `${clinic.name}, dentist in Kothrud, Pune`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TOOTH_COUNT = 10;

/** Drawn with inline styles because ImageResponse does not run Tailwind. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#dcefe7",
          color: "#43112d",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: 430,
            padding: "80px 80px 0",
            background: "#f7bfba",
          }}
        >
          <div style={{ fontSize: 76 }}>{clinic.name}</div>
          <div style={{ fontSize: 40, marginTop: 24 }}>Dentist in Kothrud, Pune</div>
        </div>
        <div style={{ display: "flex", height: 200, padding: "0 10px" }}>
          {Array.from({ length: TOOTH_COUNT }, (_, index) => (
            <div
              key={index}
              style={{
                flex: 1,
                height: 130,
                margin: "0 4px",
                background: "white",
                borderRadius: "0 0 48px 48px",
              }}
            />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
