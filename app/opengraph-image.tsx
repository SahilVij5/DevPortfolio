import { ImageResponse } from "next/og";
import {
  MONOGRAM_COLORS,
  MONOGRAM_PATHS,
  MONOGRAM_STROKE,
  MONOGRAM_VIEWBOX,
} from "@/components/brand/monogram-paths";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ACCENT = "#10B981";
const LINE = "rgba(255,255,255,0.14)";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0A0A0B",
          color: "#EDEDEC",
          backgroundImage: "radial-gradient(rgba(255,255,255,0.10) 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
        }}
      >
        <div
          style={{
            margin: "0 120px",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 64px",
            background: "#0A0A0B",
            borderLeft: `2px dashed ${LINE}`,
            borderRight: `2px dashed ${LINE}`,
          }}
        >
          <div
            style={{
              width: 104,
              height: 104,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 24,
              background: MONOGRAM_COLORS.square,
              border: `2px solid ${MONOGRAM_COLORS.border}`,
              boxShadow: "inset 0 2px 0 rgba(255,255,255,0.10), inset 0 -4px 10px rgba(0,0,0,0.5)",
            }}
          >
            <svg
              width="100"
              height="100"
              viewBox={MONOGRAM_VIEWBOX}
              fill="none"
              stroke={MONOGRAM_COLORS.letters}
              strokeWidth={MONOGRAM_STROKE}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {MONOGRAM_PATHS.map((d) => (
                <path key={d} d={d} />
              ))}
            </svg>
          </div>
          <div style={{ marginTop: 48, fontSize: 80, fontWeight: 700, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ marginTop: 12, fontSize: 28, color: "#A1A1A0" }}>{site.role}</div>
          <div
            style={{ marginTop: 40, display: "flex", alignItems: "center", fontSize: 24, color: "#8A8A86" }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 6, background: ACCENT, marginRight: 14 }} />
            Ships real payment &amp; commerce products
          </div>
        </div>
      </div>
    ),
    size,
  );
}
