import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/business";

import { servicePageSlugs } from "@/lib/services";
import { postLocale } from "@/lib/blog";
import { getAllCategorySlugs, getAllPosts } from "@/sanity/data";

// Every page of the site. Blog posts, topics and the blog index join when Sanity is connected.
const pages = [
  "",
  "/services",
  ...servicePageSlugs.map((slug) => `/services/${slug}`),
  "/prices",
  "/online-apply",
  "/design",
  "/easypaisa",
  "/about",
  "/contact",
  "/reviews",
  "/credits",
  "/blog",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories] = await Promise.all([getAllPosts(), getAllCategorySlugs()]);

  const site = pages.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      alternates: {
        languages: {
          "en-PK": `${SITE_URL}/en${path}`,
          "ur-PK": `${SITE_URL}/ur${path}`,
          "x-default": `${SITE_URL}/en${path}`,
        },
      },
    })),
  );

  // A post exists in one language only, so it has no alternates.
  const articles = posts.map((post) => ({
    url: `${SITE_URL}/${postLocale(post)}/blog/${post.slug}`,
    lastModified: post.updatedAt,
  }));
  const topics = categories.flatMap((slug) =>
    routing.locales.map((locale) => ({ url: `${SITE_URL}/${locale}/blog/category/${slug}` })),
  );

  return [...site, ...articles, ...topics];
}
