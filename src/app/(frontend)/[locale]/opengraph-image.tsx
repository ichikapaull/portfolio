import { ImageResponse } from "next/og";

export const alt = "Ilyas Dal — Product-Minded Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 64,
        background: "#f2eee5",
        color: "#27241f",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 22,
          letterSpacing: 2,
          textTransform: "uppercase",
        }}
      >
        <span>Ilyas Dal</span>
        <span style={{ color: "#42616a" }}>Product / Code / Systems</span>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 48 }}>
        <div
          style={{
            fontFamily: "serif",
            fontSize: 92,
            lineHeight: 0.92,
            maxWidth: 820,
          }}
        >
          Complicated problems into{" "}
          <span style={{ color: "#be4c20" }}>useful software.</span>
        </div>
        <div
          style={{
            width: 170,
            height: 170,
            border: "2px solid #be4c20",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 32,
          }}
        >
          01 → 04
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "2px solid #aaa092",
          paddingTop: 24,
          fontSize: 24,
        }}
      >
        <span>Product-Minded Full-Stack Developer</span>
        <span>AI · Automation · Web Products · Digital Systems</span>
      </div>
    </div>,
    size,
  );
}
