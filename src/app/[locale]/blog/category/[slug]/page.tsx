import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { PostList } from "@/components/PostList";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { categoryTitle, NO_PARAM } from "@/lib/blog";
import { pageAlternates } from "@/lib/seo";
import { getAllCategorySlugs, getCategory, getPosts } from "@/sanity/data";

export async function generateStaticParams() {
  const slugs = await getAllCategorySlugs();
  return (slugs.length ? slugs : [NO_PARAM]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/blog/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const locale = (await getLocale()) as Locale;
  const category = await getCategory(slug);
  if (!category) return {};
  const t = await getTranslations("Blog");
  const name = categoryTitle(category, locale);
  return {
    title: t("categoryMetaTitle", { name }),
    description: t("categoryMetaDescription", { name }),
    ...pageAlternates(locale, `/blog/category/${slug}`),
  };
}

export default function CategoryPage(props: PageProps<"/[locale]/blog/category/[slug]">) {
  return (
    <Suspense fallback={null}>
      <CategoryContent params={props.params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: { params: PageProps<"/[locale]/blog/category/[slug]">["params"] }) {
  const { slug } = await params;
  const locale = await getLocale();
  const category = await getCategory(slug);
  if (!category) notFound();
  const t = await getTranslations("Blog");
  const posts = await getPosts(locale, { category: slug });
  return (
    <>
      <PageHeader title={categoryTitle(category, locale)} lead={category.description ?? undefined} />
      <section className="border-t border-border">
        <div className="container-page py-10 md:py-14">
          {posts.length ? <PostList posts={posts} headingLevel={2} /> : <p className="max-w-[60ch]">{t("categoryEmpty")}</p>}
          <Link href="/blog" className="link mt-6 inline-flex min-h-11 items-center">
            {t("allPosts")}
          </Link>
        </div>
      </section>
    </>
  );
}
