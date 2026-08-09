import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Terminal-style "GN" monogram inside a bracketed frame. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#080e0b",
          borderRadius: 12,
          border: "3px solid #4ade80",
          color: "#4ade80",
          fontSize: 30,
          fontWeight: 700,
          fontFamily: "monospace",
          letterSpacing: -1,
        }}
      >
        GN
      </div>
    ),
    size
  );
}
