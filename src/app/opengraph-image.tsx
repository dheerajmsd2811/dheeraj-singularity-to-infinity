import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "DHEERAJ — From Singularity to Infinity | Web Developer & UI/UX Designer in Bengaluru";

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
          padding: "72px",
          background:
            "radial-gradient(circle at 68% 44%, rgba(99,217,232,0.22) 0%, rgba(104,81,166,0.18) 28%, rgba(2,3,8,1) 68%)",
          backgroundColor: "#020308",
          color: "#F4F6FF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: "0.28em",
            color: "#63D9E8",
            textTransform: "uppercase",
          }}
        >
          <span>DHEERAJ · DEVELOPER ECOSYSTEM</span>
          <span style={{ color: "#E5B96D" }}>12.9126° N · 77.6278° E</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 78, fontWeight: 400, lineHeight: 0.98 }}>
            From Singularity
          </div>
          <div
            style={{
              fontSize: 78,
              fontWeight: 400,
              fontStyle: "italic",
              color: "#63D9E8",
              lineHeight: 0.98,
            }}
          >
            to Infinity.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(184,194,212,0.2)",
            paddingTop: 28,
            fontSize: 22,
            color: "#B8C2D4",
          }}
        >
          <span>Dheeraj Kumar — Web Developer &amp; UI/UX Designer</span>
          <span>5+ Years · 100+ Live Websites · Bengaluru</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
