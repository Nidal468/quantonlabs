import { blogPosts } from "@/db/blogs";
import { OG_CONTENT_TYPE, OG_SIZE, renderCard } from "@/lib/og/card";

export const runtime = "nodejs";
export const revalidate = 3600;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Quanton Labs Insights";

export function generateStaticParams() {
  return blogPosts.filter(p => !p.draft).map(p => ({ id: String(p.id) }));
}

function formatDate(iso: string) {
  const d = new Date(`${iso}T12:00:00Z`);
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = blogPosts.find(p => String(p.id) === id && !p.draft);

  if (!post) {
    return renderCard({ section: "Insights", title: "Business architecture and operational intelligence" });
  }

  const meta = [formatDate(post.date), post.readTime ? `${post.readTime} min read` : null]
    .filter(Boolean)
    .join("  ·  ");

  return renderCard({ section: "Insights", label: post.category, title: post.title, meta });
}
