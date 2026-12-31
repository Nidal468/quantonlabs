import { OG_CONTENT_TYPE, OG_SIZE, renderCard } from "@/lib/og/card";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Quanton Labs: Where Is Your Company Under-Architected?";

export default function Image() {
  return renderCard({ section: "Assessment", title: "Where Is Your Company Under-Architected?" });
}
