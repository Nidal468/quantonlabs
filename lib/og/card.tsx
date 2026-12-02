import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Share card for LinkedIn, Slack, iMessage and search previews.
// Brand standard: white background, 1200x630, 80px clearance on every edge.

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const INK = "#0B0C0E";
const INK_MUTED = "#4B5563";
const RULE = "#E5E7EB";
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
    readFile(join(root, "lib/og/fonts/manrope-latin-500-normal.woff")),
    readFile(join(root, "lib/og/fonts/manrope-latin-700-normal.woff")),
    readFile(join(root, "lib/og/fonts/manrope-latin-800-normal.woff")),
    readFile(join(root, "public/images/site/logo-ink@2x.png")),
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

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#FFFFFF",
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
            <img src={logo} width={218} height={60} alt="" />
            <div
              style={{
                display: "flex",
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: INK_MUTED,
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
              letterSpacing: -2,
              color: INK,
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
              color: INK_MUTED,
            }}
          >
            <span>{meta ?? "Quanton OS runs the company so its leadership can lead it."}</span>
            <span style={{ fontWeight: 700, color: INK }}>quantonlabs.com</span>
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
