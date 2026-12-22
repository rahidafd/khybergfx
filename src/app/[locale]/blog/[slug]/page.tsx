import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { Suspense } from "react";
import { PortableBody } from "@/components/PortableBody";
import { PostList } from "@/components/PostList";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { categoryTitle, formatDate, NO_PARAM, postHreflang, postLocale } from "@/lib/blog";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, jsonLdScript } from "@/lib/schema";
import { bySlug } from "@/lib/services";
import { getAllPosts, getPost, getRelatedPosts, imageUrl } from "@/sanity/data";

export async function generateStaticParams() {
  const current = await rootLocale();
  const posts = (await getAllPosts()).filter((p) => postLocale(p) === current);
  return (posts.length ? posts.map((p) => p.slug) : [NO_PARAM]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const locale = (await getLocale()) as Locale;
  const post = await getPost(slug);
  if (!post || postLocale(post) !== locale) return {};
  const title = post.seo.metaTitle || post.title;
  const description = post.seo.metaDescription || post.excerpt;
  const image = imageUrl(post.seo.ogImage, 1200) ?? "/brand/share.png";
  const path = `/${locale}/blog/${slug}`;
  return {
    title,
    description,
    // A post exists in one language only, so there is no hreflang pair.
    alternates: { canonical: path, languages: { [postHreflang(post)]: path } },
    openGraph: {
      type: "article",
      title: `${title} | Khyber Graphics`,
      description,
      siteName: "Khyber Graphics",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title: `${title} | Khyber Graphics`, description, images: [image] },
  };
}

export default function PostPage(props: PageProps<"/[locale]/blog/[slug]">) {
  return (
    <Suspense fallback={null}>
      <PostContent params={props.params} />
    </Suspense>
  );
}

async function PostContent({ params }: { params: PageProps<"/[locale]/blog/[slug]">["params"] }) {
  const { slug } = await params;
  const locale = (await getLocale()) as Locale;
  const post = await getPost(slug);
  if (!post || postLocale(post) !== locale) notFound();

  const t = await getTranslations("Blog");
  const s = await getTranslations("Services");
  const related = await getRelatedPosts(post);
  const service = post.relatedService ? bySlug(post.relatedService) : undefined;
  const showUpdated = formatDate(post.updatedAt, locale) !== formatDate(post.publishedAt, locale);
  const path = `/${locale}/blog/${slug}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          articleJsonLd({
            locale,
            slug,
            headline: post.title,
            description: post.seo.metaDescription || post.excerpt,
            published: post.publishedAt,
            modified: post.updatedAt,
            image: imageUrl(post.seo.ogImage, 1200),
            authorName: post.author.name,
            inLanguage: post.lang === "ur" ? "ur" : post.lang === "roman-ur" ? "ur-Latn" : "en",
          }),
        )}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd([
            { name: t("breadcrumbHome"), path: `/${locale}` },
            { name: t("breadcrumbBlog"), path: `/${locale}/blog` },
            { name: post.title, path },
          ]),
        )}
      />
      {post.faq.length ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqJsonLd(post.faq))} />
      ) : null}

      <article className="container-page py-12 md:py-16">
        <nav aria-label={t("breadcrumbLabel")} className="text-small text-muted">
          <ol className="flex flex-wrap gap-x-2">
            <li>
              <Link href="/blog" className="link">{t("breadcrumbBlog")}</Link>
            </li>
          </ol>
        </nav>
        <h1 className="mt-4 max-w-[24ch] text-display">{post.title}</h1>
        <p className="mt-5 max-w-[60ch] text-lead text-muted">{post.excerpt}</p>
        <p className="mt-5 text-small text-muted">
          <Link href={`/blog/author/${post.author.slug}`} className="link">{t("by", { name: post.author.name })}</Link>
          {" · "}
          {t("published")} <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>
          {showUpdated ? (
            <>
              {" · "}
              {t("updated")} <time dateTime={post.updatedAt}>{formatDate(post.updatedAt, locale)}</time>
            </>
          ) : null}
        </p>
        {post.categories.length ? (
          <p className="mt-2 flex flex-wrap gap-x-4 text-small">
            {post.categories.map((c) => (
              <Link key={c.slug} href={`/blog/category/${c.slug}`} className="link">{categoryTitle(c, locale)}</Link>
            ))}
          </p>
        ) : null}

        <div className="mt-10 border-t border-border pt-8">
          <PortableBody value={post.body} />
        </div>

        {post.faq.length ? (
          <section aria-labelledby="faq-title" className="mt-12 max-w-[65ch] border-t border-border pt-8">
            <h2 id="faq-title" className="text-h2">{t("faq")}</h2>
            <dl className="mt-6 grid gap-6">
              {post.faq.map((item) => (
                <div key={item.question}>
                  <dt className="font-semibold">{item.question}</dt>
                  <dd className="mt-2 text-muted">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        {service ? (
          <aside className="mt-12 max-w-[65ch] border-t-2 border-fg pt-4">
            <p>{t("relatedService", { service: s(`items.${service.slug}.name`) })}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href={service.href} className="btn btn-secondary">{s(`items.${service.slug}.name`)}</Link>
              <WhatsAppButton label={t("askUs")} message={s(`items.${service.slug}.wa`)} />
            </div>
          </aside>
        ) : null}
      </article>

      {related.length ? (
        <section aria-labelledby="related-title" className="border-t border-border">
          <div className="container-page py-10 md:py-14">
            <h2 id="related-title" className="text-h2">{t("related")}</h2>
            <div className="mt-6 max-w-[900px]">
              <PostList posts={related} />
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

