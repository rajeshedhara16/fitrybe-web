import { ImageResponse } from "next/og";

export const alt = "Fitrybe: train together, wherever you are";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ring =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="34" fill="none" stroke="#FF5722" stroke-width="13" stroke-dasharray="55.2 16" transform="rotate(-90 50 50)"/></svg>',
  );

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 70px 0 80px",
          background: "#0D1015",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 660 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2 }}>
            Train together, wherever you are.
          </div>
          <div style={{ fontSize: 32, marginTop: 32, color: "#A9B0BB" }}>Fitrybe</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={ring} width={380} height={380} alt="" />
      </div>
    ),
    size,
  );
}
