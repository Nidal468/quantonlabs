import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Share card for LinkedIn, Slack, iMessage and search previews.
// Dark card matching og-logo.png, 1200x630, 80px clearance on every edge.
// Logo is the 611x184 white mark, drawn at 240x72 so it stays sharp at 2x.

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const BG = "#0B0C0E";
const GLOW = "radial-gradient(ellipse 70% 80% at 50% 45%, #1F2147 0%, #16152E 40%, #0B0C0E 100%)";
const TEXT = "#FFFFFF";
const TEXT_MUTED = "rgba(255,255,255,0.62)";
const RULE = "rgba(255,255,255,0.14)";
const GRADIENT = "linear-gradient(90deg, #2B60EB 0%, #4655EB 25%, #584DEB 50%, #7341EA 75%, #8B37EA 100%)";

type CardInput = {
  section: string;
  label?: string;
  title: string;
  meta?: string;
};

const root = process.cwd();

async function assets() {
  const [w500, w700, w800, logo] = await Promise.all([
    readFile(join(root, "lib/og/fonts/manrope-500.ttf")),
    readFile(join(root, "lib/og/fonts/manrope-700.ttf")),
    readFile(join(root, "lib/og/fonts/manrope-800.ttf")),
    readFile(join(root, "public/images/assets/QL_LOGO_WHITE_TRANSPARENT_v1_1_Aug2026.png")),
  ]);
  return { w500, w700, w800, logo: `data:image/png;base64,${logo.toString("base64")}` };
}

function titleSize(title: string) {
  const n = title.length;
  if (n <= 40) return 76;
  if (n <= 60) return 66;
  if (n <= 85) return 56;
  return 48;
}

export async function renderCard({ section, label, title, meta }: CardInput) {
  const { w500, w700, w800, logo } = await assets();
  title = title.replace(/\s+/g, " ").trim();
  const size = titleSize(title);
  // The renderer mis-measures some letter + punctuation pairs in Manrope ("y," "p's"),
  // leaving a wide gap after the word. A zero-width non-joiner between them fixes it.
  title = title.replace(/([A-Za-z])([,.;:!?'’])/g, "$1‌$2");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: BG,
          backgroundImage: GLOW,
          fontFamily: "Manrope",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 10, backgroundImage: GRADIENT }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flexGrow: 1,
            padding: "80px 80px 80px 80px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={240} height={72} alt="" />
            <div
              style={{
                display: "flex",
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: TEXT_MUTED,
              }}
            >
              {label ? `${section} · ${label}` : section}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: size,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: 0,
              color: TEXT,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: `2px solid ${RULE}`,
              paddingTop: 24,
              fontSize: 22,
              fontWeight: 500,
              color: TEXT_MUTED,
            }}
          >
            <span>{meta ?? "Quanton OS runs the company so its leadership can lead it."}</span>
            <span style={{ fontWeight: 700, color: TEXT }}>quantonlabs.com</span>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Manrope", data: w500, weight: 500, style: "normal" },
        { name: "Manrope", data: w700, weight: 700, style: "normal" },
        { name: "Manrope", data: w800, weight: 800, style: "normal" },
      ],
    },
  );
}
