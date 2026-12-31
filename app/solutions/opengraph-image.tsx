import { OG_CONTENT_TYPE, OG_SIZE, renderCard } from "@/lib/og/card";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Quanton Labs: One system, built around how each industry makes and loses money.";

export default function Image() {
  return renderCard({ section: "Solutions", title: "One system, built around how each industry makes and loses money." });
}
