import { OG_CONTENT_TYPE, OG_SIZE, renderCard } from "@/lib/og/card";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Quanton Labs: Where the system runs, and what changed.";

export default function Image() {
  return renderCard({ section: "Case studies", title: "Where the system runs, and what changed." });
}
