import { OG_CONTENT_TYPE, OG_SIZE, renderCard } from "@/lib/og/card";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Quanton Labs: Quanton OS runs the company so its leadership can lead it.";

export default function Image() {
  return renderCard({ section: "Quanton OS", title: "Quanton OS runs the company so its leadership can lead it.", meta: "The Architecture of Intelligent Business" });
}
