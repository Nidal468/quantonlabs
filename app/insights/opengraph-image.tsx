import { OG_CONTENT_TYPE, OG_SIZE, renderCard } from "@/lib/og/card";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Quanton Labs: Business architecture, operational intelligence, and why AI needs infrastructure.";

export default function Image() {
  return renderCard({ section: "Insights", title: "Business architecture, operational intelligence, and why AI needs infrastructure." });
}
