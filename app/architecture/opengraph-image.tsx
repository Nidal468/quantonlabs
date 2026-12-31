import { OG_CONTENT_TYPE, OG_SIZE, renderCard } from "@/lib/og/card";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Quanton Labs: How Quanton OS is built, how it decides, and how leadership stays in control.";

export default function Image() {
  return renderCard({ section: "Architecture", title: "How Quanton OS is built, how it decides, and how leadership stays in control." });
}
