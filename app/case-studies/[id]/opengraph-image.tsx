import { CASES, byId } from "@/content/case-studies";
import { OG_CONTENT_TYPE, OG_SIZE, renderCard } from "@/lib/og/card";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Quanton Labs case study";

export function generateStaticParams() {
  return CASES.map(c => ({ id: String(c.id) }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = byId(Number(id));

  if (!c) {
    return renderCard({ section: "Case study", title: "Quanton OS in the field" });
  }

  return renderCard({ section: "Case study", label: c.sector, title: c.title, meta: c.program });
}
