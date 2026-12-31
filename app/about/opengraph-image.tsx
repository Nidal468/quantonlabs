import { OG_CONTENT_TYPE, OG_SIZE, renderCard } from "@/lib/og/card";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Quanton Labs: Quanton Labs builds the system that runs the company.";

export default function Image() {
  return renderCard({ section: "About", title: "Quanton Labs builds the system that runs the company." });
}
