import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { categoryTitle, formatDate, postPath } from "@/lib/blog";
import type { PostSummary } from "@/sanity/data";

// Ruled list of articles: title, excerpt, date and topics. No cards.
export async function PostList({ posts, headingLevel = 3 }: { posts: PostSummary[]; headingLevel?: 2 | 3 }) {
  const locale = await getLocale();
  const t = await getTranslations("Blog");
  const Heading = `h${headingLevel}` as "h2" | "h3";
  return (
    <ul className="rate-card">
      {posts.map((post) => (
        <li key={post._id} className="border-b border-border">
          <Link href={postPath(post)} className="block px-4 py-5 text-fg no-underline hover:bg-bg">
            <Heading className="text-h3 underline decoration-border underline-offset-4">{post.title}</Heading>
            <span className="mt-2 block max-w-[65ch] text-muted">{post.excerpt}</span>
            <span className="mt-2 block text-small text-muted">
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>
              {post.categories.length ? <> · {post.categories.map((c) => categoryTitle(c, locale)).join(", ")}</> : null}
              <span className="sr-only"> {t("readMore")}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
