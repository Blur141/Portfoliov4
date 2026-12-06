import { ImageResponse } from "next/og";
import { site } from "@/data/content";

/* Generated at build time → /opengraph-image (1200×630). Also used by X/Twitter. */
export const alt = `${site.name} — ${site.role}`;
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
          padding: "64px 72px",
          background: "#ECEAE4",
          color: "#141312",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, letterSpacing: 1 }}>
          <div style={{ display: "flex", flexDirection: "column", fontWeight: 700, textTransform: "uppercase" }}>
            <span>{site.nameLines[0]}</span>
            <span>{site.nameLines[1]}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, textTransform: "uppercase" }}>
            <div style={{ width: 14, height: 14, borderRadius: 999, background: "#FF4A1C" }} />
            {site.statusShort} · {site.location}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 168, fontWeight: 900, lineHeight: 0.85, letterSpacing: -6 }}>
          <span>LINUX</span>
          <span style={{ alignSelf: "flex-end" }}>ENGINEER</span>
        </div>
        <div style={{ display: "flex", borderTop: "2px solid rgba(20,19,18,0.2)", paddingTop: 20, fontSize: 28 }}>
          {site.heroSub}
        </div>
      </div>
    ),
    size,
  );
}
