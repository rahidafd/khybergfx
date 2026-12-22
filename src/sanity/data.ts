import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "next-sanity";
import type { PortableTextBlock } from "@portabletext/types";
import { apiVersion, dataset, isSanityConfigured, projectId } from "./env";

// Blog content from Sanity. Every read is cached under the "sanity" tag; the
// webhook at /api/revalidate clears it when someone publishes. A post shows
// only once `publishedAt` has passed, so a future date schedules it (the
// hourly cache refresh picks it up even without the webhook).

export const SANITY_TAG = "sanity";

export type CategoryRef = { title: string; titleUr: string | null; slug: string };

export type PostSummary = {
  _id: string;
  title: string;
  slug: string;
  lang: "en" | "ur" | "roman-ur";
  publishedAt: string;
  updatedAt: string;
  excerpt: string;
  categories: CategoryRef[];
  relatedService: string | null;
};

export type SanityImage = { asset?: { _ref: string }; alt?: string };

export type Post = PostSummary & {
  body: (PortableTextBlock | (SanityImage & { _type: "image"; _key: string }))[];
  faq: { question: string; answer: string }[];
  author: { name: string; slug: string };
  seo: { metaTitle: string | null; metaDescription: string | null; ogImage: SanityImage | null };
};

export type Author = { name: string; slug: string; bio: string | null };
export type Category = CategoryRef & { description: string | null };

const client = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published" })
  : null;

/** Which post languages belong to which site language. */
export const langsFor = (locale: string) => (locale === "ur" ? ["ur"] : ["en", "roman-ur"]);
/** The site language a post is shown in. */
export const localeOfPost = (lang: string) => (lang === "ur" ? "ur" : "en");

const LIVE = `_type == "post" && defined(slug.current) && publishedAt <= now()`;
const SUMMARY = `_id, title, "slug": slug.current, lang, publishedAt,
  "updatedAt": coalesce(updatedAt, _updatedAt), excerpt, relatedService,
  "categories": coalesce(categories[]->{title, titleUr, "slug": slug.current}, [])`;

async function query<T>(groq: string, params: Record<string, unknown>, fallback: T): Promise<T> {
  if (!client) return fallback;
  try {
    return await client.fetch<T>(groq, params);
  } catch (error) {
    // A Sanity outage should not break the shop's site: show the empty state.
    console.error("Sanity fetch failed", error);
    return fallback;
  }
}

export async function getPosts(
  locale: string,
  opts: { limit?: number; category?: string; author?: string } = {},
): Promise<PostSummary[]> {
  "use cache";
  cacheTag(SANITY_TAG);
  cacheLife("hours");
  const { limit = 50, category = "", author = "" } = opts;
  return query(
    `*[${LIVE} && lang in $langs
       && (!defined($category) || $category == "" || $category in categories[]->slug.current)
       && (!defined($author) || $author == "" || author->slug.current == $author)
     ] | order(publishedAt desc)[0...$limit]{${SUMMARY}}`,
    { langs: langsFor(locale), limit, category, author },
    [],
  );
}

export async function getPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheTag(SANITY_TAG);
  cacheLife("hours");
  return query(
    `*[${LIVE} && slug.current == $slug][0]{
       ${SUMMARY}, body, "faq": coalesce(faq[]{question, answer}, []),
       "author": author->{name, "slug": slug.current},
       "seo": {"metaTitle": seo.metaTitle, "metaDescription": seo.metaDescription, "ogImage": seo.ogImage}
     }`,
    { slug },
    null,
  );
}

export async function getRelatedPosts(post: PostSummary): Promise<PostSummary[]> {
  "use cache";
  cacheTag(SANITY_TAG);
  cacheLife("hours");
  return query(
    `*[${LIVE} && lang in $langs && slug.current != $slug
       && (count(categories[@->slug.current in $cats]) > 0 || (defined($service) && relatedService == $service))
     ] | order(publishedAt desc)[0...3]{${SUMMARY}}`,
    { langs: langsFor(localeOfPost(post.lang)), slug: post.slug, cats: post.categories.map((c) => c.slug), service: post.relatedService },
    [],
  );
}

export async function getCategories(locale: string): Promise<Category[]> {
  "use cache";
  cacheTag(SANITY_TAG);
  cacheLife("hours");
  return query(
    `*[_type == "category" && defined(slug.current) && count(*[${LIVE} && lang in $langs && references(^._id)]) > 0]
       | order(title asc){title, titleUr, "slug": slug.current, description}`,
    { langs: langsFor(locale) },
    [],
  );
}

export async function getCategory(slug: string): Promise<Category | null> {
  "use cache";
  cacheTag(SANITY_TAG);
  cacheLife("hours");
  return query(`*[_type == "category" && slug.current == $slug][0]{title, titleUr, "slug": slug.current, description}`, { slug }, null);
}

export async function getAuthor(slug: string): Promise<Author | null> {
  "use cache";
  cacheTag(SANITY_TAG);
  cacheLife("hours");
  return query(`*[_type == "author" && slug.current == $slug][0]{name, "slug": slug.current, bio}`, { slug }, null);
}

/** Every live post, for the sitemap, the feed and static params. */
export async function getAllPosts(): Promise<PostSummary[]> {
  "use cache";
  cacheTag(SANITY_TAG);
  cacheLife("hours");
  return query(`*[${LIVE}] | order(publishedAt desc){${SUMMARY}}`, {}, []);
}

export async function getAllCategorySlugs(): Promise<string[]> {
  "use cache";
  cacheTag(SANITY_TAG);
  cacheLife("hours");
  return query(`*[_type == "category" && defined(slug.current)].slug.current`, {}, []);
}

export async function getAllAuthorSlugs(): Promise<string[]> {
  "use cache";
  cacheTag(SANITY_TAG);
  cacheLife("hours");
  return query(`*[_type == "author" && defined(slug.current)].slug.current`, {}, []);
}

export function imageUrl(image: SanityImage | null | undefined, width = 1200) {
  if (!image?.asset?._ref) return null;
  // "image-<id>-<WxH>-<ext>" -> https://cdn.sanity.io/images/<project>/<dataset>/<id>-<WxH>.<ext>
  const match = image.asset._ref.match(/^image-(.+)-(\d+x\d+)-([a-z]+)$/);
  if (!match || !isSanityConfigured) return null;
  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${match[1]}-${match[2]}.${match[3]}?w=${width}&auto=format`;
}
