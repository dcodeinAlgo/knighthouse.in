import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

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
          background: "#0c0a08",
          color: "#d4b483",
          fontSize: 18,
          fontFamily: "serif",
          letterSpacing: 1,
        }}
      >
        K
      </div>
    ),
    size,
  );
}
