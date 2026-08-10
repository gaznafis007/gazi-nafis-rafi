import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Gazi Nafis Rafi — Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#060b08",
          backgroundImage:
            "linear-gradient(rgba(74,222,128,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,0.07) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#e7f5ec",
          fontFamily: "monospace",
          border: "2px solid rgba(74,222,128,0.35)",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, color: "#4ade80" }}>
          nafis@dev:~$ whoami
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 76,
            fontWeight: 700,
            marginTop: 20,
            color: "#4ade80",
          }}
        >
          Gazi Nafis Rafi
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 32,
            marginTop: 12,
            color: "#22d3ee",
          }}
        >
          &gt; Full-Stack Developer · Next.js · Node · AI
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 22,
            marginTop: 40,
            color: "#7c8f84",
          }}
        >
          // TypeScript · React · PostgreSQL · Redis · LangChain · Three.js
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginTop: 48,
            fontSize: 20,
            color: "#4ade80",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#4ade80",
            }}
          />
          system online — open to work
        </div>
      </div>
    ),
    { ...size }
  );
}
