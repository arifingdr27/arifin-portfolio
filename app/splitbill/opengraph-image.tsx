import { ImageResponse } from "next/og";

export const alt = "Splitbill Online — Bagi Tagihan dari Foto Struk";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          background: "linear-gradient(145deg, #0b0f0c 0%, #132018 55%, #0b0f0c 100%)",
          color: "#e8eee9",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#3ecf8e",
            fontFamily: "ui-monospace, monospace",
          }}
        >
          nrarivin.online
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1,
            }}
          >
            Splitbill
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 36,
              color: "#9aa89e",
              maxWidth: 820,
              lineHeight: 1.3,
            }}
          >
            Bagi tagihan online dari foto struk — OCR, patungan, share link.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
