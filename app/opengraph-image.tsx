import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

export const alt = `${site.name} | ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (pkg: string, file: string) => readFile(join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file));

export default async function OpengraphImage() {
  const [g500, g600, serif, mono] = await Promise.all([
    font("geist-sans", "geist-sans-latin-500-normal.woff"),
    font("geist-sans", "geist-sans-latin-600-normal.woff"),
    font("instrument-serif", "instrument-serif-latin-400-italic.woff"),
    font("geist-mono", "geist-mono-latin-500-normal.woff"),
  ]);

  const ink = "#111110";
  const terms = ["LLM agents", "Demand forecasting", "Data pipelines", "Computer vision", "Azure", "Airflow"];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#EEEBE5", color: ink, fontFamily: "Geist" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "56px 64px 40px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: "Mono",
              fontSize: 18,
              letterSpacing: 1,
              color: "#4A4741",
              borderTop: `1.5px solid ${ink}`,
              paddingTop: 16,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 40,
                  background: ink,
                  color: "#EEEBE5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "Geist",
                  fontWeight: 600,
                  fontSize: 17,
                }}
              >
                L<span style={{ fontFamily: "Serif", color: "#FF5B1F", fontSize: 20, fontWeight: 400 }}>S</span>
              </div>
              PORTFOLIO — 2026
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 10, height: 10, borderRadius: 10, background: "#23A55A" }} />
              NOIDA, INDIA
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
            <div style={{ display: "flex", fontFamily: "Serif", fontSize: 56, lineHeight: 1, letterSpacing: -0.5, color: "#4A4741" }}>
              Sr. Data Engineer & AI/ML Engineer
            </div>
            <div style={{ display: "flex", fontSize: 126, fontWeight: 600, letterSpacing: -7, lineHeight: 0.9, marginTop: 14, marginLeft: -5, whiteSpace: "nowrap" }}>
              Laksh Shrivastava
            </div>
            <div style={{ display: "flex", fontSize: 26, fontWeight: 500, letterSpacing: -0.6, color: "#4A4741", marginTop: 28, maxWidth: 790, lineHeight: 1.3 }}>
              Data pipelines, demand forecasting and LLM products for Reckitt, Dabur, Del Monte and Hero MotoCorp.
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 22,
            height: 74,
            padding: "0 64px",
            background: "#FF5B1F",
            color: "#160700",
            fontSize: 30,
            fontWeight: 500,
            letterSpacing: -1,
            overflow: "hidden",
            whiteSpace: "nowrap",
          }}
        >
          {terms.map((t, i) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <span style={i % 2 ? { fontFamily: "Serif", fontSize: 33, letterSpacing: 0 } : {}}>{t}</span>
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M12 0v24M0 12h24M3.5 3.5l17 17M20.5 3.5l-17 17" stroke="#160700" strokeWidth="2.6" />
              </svg>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: g500, weight: 500, style: "normal" },
        { name: "Geist", data: g600, weight: 600, style: "normal" },
        { name: "Serif", data: serif, weight: 400, style: "normal" },
        { name: "Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
