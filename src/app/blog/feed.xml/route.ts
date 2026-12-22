import { SITE_URL } from "@/lib/business";
import { postLocale } from "@/lib/blog";
import { getAllPosts } from "@/sanity/data";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// One RSS feed for every live post, newest first. Each item links to the
// post in its own language (/en/blog/... or /ur/blog/...).
export async function GET() {
  const posts = await getAllPosts();
  const items = posts
    .map((post) => {
      const url = `${SITE_URL}/${postLocale(post)}/blog/${post.slug}`;
      return `<item><title>${esc(post.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate><description>${esc(post.excerpt)}</description>${post.categories.map((c) => `<category>${esc(c.title)}</category>`).join("")}</item>`;
    })
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Khyber Graphics blog</title><link>${SITE_URL}/en/blog</link><description>Plain answers about printing, online forms, Easypaisa and design in Peshawar.</description><language>en</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
