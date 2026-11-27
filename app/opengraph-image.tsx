import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: 72,
          background: "linear-gradient(135deg, #051F20 0%, #0B2B26 55%, #235347 140%)",
          color: "#DAF1DE",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 10,
              background: "#DAF1DE",
              color: "#051F20",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            {profile.initials}
          </div>
          <div style={{ fontSize: 28, color: "#8EB69B", letterSpacing: 4 }}>
            {`${profile.name.toUpperCase()} · ${profile.location.toUpperCase()}`}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, display: "flex" }}>
            Turning Digital Strategies
          </div>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, color: "#8EB69B", display: "flex" }}>
            Into Measurable Growth.
          </div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 26, color: "#DAF1DE" }}>
          {["SEO", "Google Ads", "Meta Ads", "Content Strategy", "GEO"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 22px",
                border: "2px solid #8EB69B",
                borderRadius: 999,
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
