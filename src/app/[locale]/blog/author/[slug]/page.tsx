import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { PostList } from "@/components/PostList";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { NO_PARAM } from "@/lib/blog";
import { pageAlternates } from "@/lib/seo";
import { getAllAuthorSlugs, getAuthor, getPosts } from "@/sanity/data";

export async function generateStaticParams() {
  const slugs = await getAllAuthorSlugs();
  return (slugs.length ? slugs : [NO_PARAM]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/blog/author/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const locale = (await getLocale()) as Locale;
  const author = await getAuthor(slug);
  if (!author) return {};
  const t = await getTranslations("Blog");
  return {
    title: t("authorMetaTitle", { name: author.name }),
    description: author.bio ?? t("authorMetaDescription", { name: author.name }),
    ...pageAlternates(locale, `/blog/author/${slug}`),
  };
}

export default function AuthorPage(props: PageProps<"/[locale]/blog/author/[slug]">) {
  return (
    <Suspense fallback={null}>
      <AuthorContent params={props.params} />
    </Suspense>
  );
}

async function AuthorContent({ params }: { params: PageProps<"/[locale]/blog/author/[slug]">["params"] }) {
  const { slug } = await params;
  const locale = await getLocale();
  const author = await getAuthor(slug);
  if (!author) notFound();
  const t = await getTranslations("Blog");
  const posts = await getPosts(locale, { author: slug });
  return (
    <>
      <PageHeader title={t("articlesBy", { name: author.name })} lead={author.bio ?? undefined} />
      <section className="border-t border-border">
        <div className="container-page py-10 md:py-14">
          {posts.length ? <PostList posts={posts} headingLevel={2} /> : <p className="max-w-[60ch]">{t("empty")}</p>}
          <Link href="/blog" className="link mt-6 inline-flex min-h-11 items-center">
            {t("allPosts")}
          </Link>
        </div>
      </section>
    </>
  );
}
