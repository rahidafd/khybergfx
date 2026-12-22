import type { Locale } from "@/i18n/routing";
import { localeOfPost, type CategoryRef, type PostSummary } from "@/sanity/data";

/** "22 December 2026" with Latin figures in both languages (matches the site's prices). */
export function formatDate(iso: string, locale: string) {
  const tag = locale === "ur" ? "ur-PK-u-nu-latn" : "en-GB";
  return new Intl.DateTimeFormat(tag, { dateStyle: "long", timeZone: "Asia/Karachi" }).format(new Date(iso));
}

export const postPath = (post: Pick<PostSummary, "slug">) => `/blog/${post.slug}`;
export const postLocale = (post: Pick<PostSummary, "lang">): Locale => localeOfPost(post.lang) as Locale;

export const categoryTitle = (category: CategoryRef, locale: string) =>
  locale === "ur" && category.titleUr ? category.titleUr : category.title;

/** hreflang tag for a post: only its own language exists. */
export const postHreflang = (post: Pick<PostSummary, "lang">) => (post.lang === "ur" ? "ur-PK" : "en-PK");

/** Placeholder static param: Cache Components needs at least one, and it renders a 404. */
export const NO_PARAM = "_none";
