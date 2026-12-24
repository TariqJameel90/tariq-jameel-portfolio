import { ImageResponse } from "next/og";

export const alt = "Tariq Jameel — WordPress & Web Developer | Local SEO in Training";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Cream + gold Open Graph card (text only, no photo embedding). */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 88px",
          backgroundColor: "#FAF6EF",
          color: "#1C1917",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 30,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#8A6D2F",
            fontFamily: "Arial, sans-serif",
            fontWeight: 700,
          }}
        >
          WordPress Websites &amp; Local SEO
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 104,
            fontStyle: "italic",
            fontWeight: 700,
            color: "#B08D4C",
            lineHeight: 1.05,
          }}
        >
          Tariq Jameel
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 46,
            fontWeight: 700,
            lineHeight: 1.25,
            fontFamily: "Arial, sans-serif",
          }}
        >
          WordPress &amp; Web Developer
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 16,
            fontSize: 34,
            color: "#57534E",
            fontFamily: "Arial, sans-serif",
          }}
        >
          Local SEO Specialist in Training · Pakistan
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            width: 180,
            height: 8,
            borderRadius: 999,
            backgroundColor: "#B08D4C",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
