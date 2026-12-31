import data from "@/content/solutions/manufacturing-distribution";
import { OG_CONTENT_TYPE, OG_SIZE, renderCard } from "@/lib/og/card";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = `Quanton OS for ${data.name}`;

export default function Image() {
  return renderCard({ section: "Solutions", label: data.name, title: data.hero.h1 });
}
