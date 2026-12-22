import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { PostList } from "@/components/PostList";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Link } from "@/i18n/navigation";
import { categoryTitle } from "@/lib/blog";
import { pageMetadata } from "@/lib/page-meta";
import { getCategories, getPosts } from "@/sanity/data";

export async function generateMetadata(): Promise<Metadata> {
  const base = await pageMetadata("/blog", "Blog");
  return { ...base, alternates: { ...base.alternates, types: { "application/rss+xml": "/blog/feed.xml" } } };
}

export default async function BlogPage() {
  const locale = await getLocale();
  const t = await getTranslations("Blog");
  const a = await getTranslations("Actions");
  const [posts, categories] = await Promise.all([getPosts(locale), getCategories(locale)]);

  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} />
      <section aria-label={t("title")} className="border-t border-border">
        <div className="container-page py-10 md:py-14">
          {posts.length === 0 ? (
            <div className="max-w-[60ch]">
              <p>{t("empty")}</p>
              <WhatsAppButton className="mt-6" label={t("askUs")} message={a("greeting")} />
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-8 md:order-last">
                <PostList posts={posts} headingLevel={2} />
              </div>
              <aside className="md:col-span-4">
                {categories.length ? (
                  <nav aria-labelledby="topics-title">
                    <h2 id="topics-title" className="text-h3">{t("categories")}</h2>
                    <ul className="mt-3">
                      {categories.map((c) => (
                        <li key={c.slug}>
                          <Link href={`/blog/category/${c.slug}`} className="link inline-flex min-h-11 items-center">
                            {categoryTitle(c, locale)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ) : null}
                <a className="link mt-4 inline-flex min-h-11 items-center" href="/blog/feed.xml">
                  {t("rss")}
                </a>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
