import { ImageResponse } from "next/og";

export const alt = "David Robert, software developer and data analyst";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", width: "100%", height: "100%",
      background: "#f6f3eb", color: "#172b2e", padding: "64px 72px",
      border: "16px solid #185c57",
    }}>
      <div style={{ display: "flex", alignItems: "center", color: "#185c57", fontSize: 28, fontWeight: 700 }}>
        DR. &nbsp; / &nbsp; DAVID ROBERT
      </div>
      <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.04, marginTop: 75, maxWidth: 950 }}>
        Software development &amp; data analysis
      </div>
      <div style={{ display: "flex", marginTop: "auto", borderTop: "2px solid #c9d1c7", paddingTop: 20, color: "#4e6464", fontSize: 24 }}>
        Portfolio &nbsp; · &nbsp; Nairobi, Kenya
      </div>
    </div>,
    size,
  );
}
