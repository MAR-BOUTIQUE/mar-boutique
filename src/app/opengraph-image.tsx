import { ImageResponse } from "next/og";

// Imagen por defecto al compartir el enlace (WhatsApp, Instagram, Facebook…).
// Las fichas de producto ya traen la foto del producto, que tiene prioridad.
export const alt = "Mar Boutique — Mujeres que visten con intención";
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
          alignItems: "center",
          justifyContent: "center",
          background: "#ECD6D1",
          color: "#252525",
          padding: "0 80px",
        }}
      >
        <div style={{ width: 96, height: 3, background: "#252525", marginBottom: 48, display: "flex" }} />
        <div style={{ fontSize: 112, letterSpacing: 2, textAlign: "center", display: "flex" }}>Mar Boutique</div>
        <div style={{ fontSize: 40, marginTop: 32, color: "#7B7B7B", textAlign: "center", display: "flex" }}>
          Mujeres que visten con intención
        </div>
        <div style={{ width: 96, height: 3, background: "#252525", marginTop: 48, display: "flex" }} />
      </div>
    ),
    { ...size }
  );
}
