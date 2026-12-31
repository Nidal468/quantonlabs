import { OG_CONTENT_TYPE, OG_SIZE, renderCard } from "@/lib/og/card";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Quanton Labs: One to three agents, each deployed for a specific function.";

export default function Image() {
  return renderCard({ section: "Modular Agent Program", title: "One to three agents, each deployed for a specific function." });
}
