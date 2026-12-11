import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated social share card — no static asset to keep in sync. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #05070f 0%, #0a1020 55%, #0c1a24 100%)",
          color: "#f4f7fc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "999px",
              background: "#4de1c1",
            }}
          />
          <div
            style={{
              fontSize: "22px",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#4de1c1",
            }}
          >
            Portfolio
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "86px", fontWeight: 700, lineHeight: 1.05 }}>
            {site.name}
          </div>
          <div style={{ marginTop: "22px", fontSize: "38px", color: "#8ab8ff" }}>
            {site.tagline}
          </div>
          <div style={{ marginTop: "18px", fontSize: "27px", color: "#a3aec4" }}>
            AI · Machine Learning · Full-Stack Development
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "24px",
            color: "#7f8ba4",
          }}
        >
          <div>{site.location}</div>
          <div>{site.email}</div>
        </div>
      </div>
    ),
    size,
  );
}
