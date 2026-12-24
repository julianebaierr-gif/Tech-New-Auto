import { getAllPosts } from "@/lib/posts";
import { SITE_URL, SITE_NAME, CONTACT_EMAIL } from "@/lib/site";

export const dynamic = "force-static";

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// RSS 2.0 feed of every article, newest first.
export function GET() {
  const posts = getAllPosts();
  const latest = posts.length ? new Date(posts[0].updated || posts[0].date) : new Date("2026-12-24");
  const items = posts
    .map((p) => {
      const url = `${SITE_URL}/${p.slug}/`;
      const img = p.coverImage.startsWith("http") ? p.coverImage : `${SITE_URL}${p.coverImage}`;
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <category>${esc(p.category)}</category>
      <description>${esc(p.description || p.excerpt)}</description>
      <enclosure url="${esc(img)}" type="image/jpeg" length="0" />
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME}</title>
    <link>${SITE_URL}/</link>
    <description>Plain-English guides to home networking, remote access, PC and Mac problems, hardware, security, AI tools and business IT.</description>
    <language>en-us</language>
    <managingEditor>${CONTACT_EMAIL} (${SITE_NAME} Team)</managingEditor>
    <lastBuildDate>${latest.toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
