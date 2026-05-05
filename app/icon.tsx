import { ImageResponse } from "next/og";

export const contentType = "image/png";

export function generateImageMetadata() {
  return [
    { id: "192", size: { width: 192, height: 192 } },
    { id: "512", size: { width: 512, height: 512 } },
  ];
}

export default function Icon({ id }: { id: string }) {
  const size = id === "512" ? 512 : 192;
  const fontSize = Math.round(size * 0.6);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0066ff",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize,
          fontWeight: 700,
          letterSpacing: "-0.05em",
        }}
      >
        M
      </div>
    ),
    { width: size, height: size },
  );
}
