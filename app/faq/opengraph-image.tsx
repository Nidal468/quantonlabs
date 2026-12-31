import { OG_CONTENT_TYPE, OG_SIZE, renderCard } from "@/lib/og/card";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Quanton Labs: What Quanton OS is, how it is governed, and what an engagement involves.";

export default function Image() {
  return renderCard({ section: "FAQ", title: "What Quanton OS is, how it is governed, and what an engagement involves." });
}
