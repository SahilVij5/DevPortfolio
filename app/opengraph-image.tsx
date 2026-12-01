import { ImageResponse } from "next/og";
import { SEAL_FRAME, SEAL_GLYPH_PATHS, SEAL_VIEWBOX } from "@/components/brand/seal-paths";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ACCENT = "#E5484D";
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
          <svg
            width="96"
            height="96"
            viewBox={SEAL_VIEWBOX}
            fill="none"
            stroke={ACCENT}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect
              x={SEAL_FRAME.x}
              y={SEAL_FRAME.y}
              width={SEAL_FRAME.size}
              height={SEAL_FRAME.size}
              rx={SEAL_FRAME.radius}
              strokeWidth={2.25}
            />
            {SEAL_GLYPH_PATHS.map((d) => (
              <path key={d} d={d} strokeWidth={2.5} />
            ))}
          </svg>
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
