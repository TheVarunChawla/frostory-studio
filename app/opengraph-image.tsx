import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#fff8f2",
          color: "#45271f",
          padding: 72
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 800 }}>Frostory Studio</div>
        <div style={{ fontSize: 40, marginTop: 24 }}>Every Celebration Has A Story</div>
        <div style={{ fontSize: 28, marginTop: 48, color: "#b94868" }}>Home Bakery | Delhi NCR</div>
      </div>
    ),
    size
  );
}
