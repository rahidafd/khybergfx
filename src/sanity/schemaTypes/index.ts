import { defineArrayMember, defineField, defineType } from "sanity";
import { servicePageSlugs } from "../../lib/services";

// Post languages. A post lives at /en/blog/... (en, roman-ur) or /ur/blog/... (ur).
export const postLanguages = [
  { title: "English", value: "en" },
  { title: "Urdu (اردو script)", value: "ur" },
  { title: "Roman Urdu (Urdu in English letters)", value: "roman-ur" },
] as const;

const seo = defineType({
  name: "seo",
  title: "Search and sharing",
  type: "object",
  fields: [
    defineField({ name: "metaTitle", title: "Meta title", type: "string", description: "Up to 60 characters. Leave empty to use the post title.", validation: (r) => r.max(70) }),
    defineField({ name: "metaDescription", title: "Meta description", type: "text", rows: 3, description: "Up to 155 characters. Leave empty to use the excerpt.", validation: (r) => r.max(170) }),
    defineField({ name: "ogImage", title: "Share image", type: "image", options: { hotspot: true }, description: "1200 by 630 works best. Leave empty to use the shop's default image." }),
  ],
});

const faqItem = defineType({
  name: "faqItem",
  title: "Question and answer",
  type: "object",
  fields: [
    defineField({ name: "question", type: "string", validation: (r) => r.required() }),
    defineField({ name: "answer", type: "text", rows: 4, description: "A short, plain answer. Aim for 40 to 60 words.", validation: (r) => r.required() }),
  ],
  preview: { select: { title: "question" } },
});

const author = defineType({
  name: "author",
  title: "Author",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name", maxLength: 60 }, validation: (r) => r.required() }),
    defineField({ name: "bio", title: "Short bio", type: "text", rows: 3 }),
  ],
  preview: { select: { title: "name" } },
  initialValue: { name: "Khyber Graphics" },
});

const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title (English)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "titleUr", title: "Title (Urdu)", type: "string" }),
    defineField({ name: "slug", type: "slug", options: { source: "title", maxLength: 60 }, validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 2 }),
  ],
  preview: { select: { title: "title" } },
});

const post = defineType({
  name: "post",
  title: "Post",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required().max(110) }),
    defineField({ name: "slug", type: "slug", options: { source: "title", maxLength: 80 }, validation: (r) => r.required() }),
    defineField({
      name: "lang",
      title: "Language",
      type: "string",
      options: { list: [...postLanguages], layout: "radio" },
      initialValue: "en",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Publish on",
      type: "datetime",
      description: "The post appears on the site only once this date and time have passed. Set a future date to schedule it.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "updatedAt", title: "Last updated", type: "datetime", description: "Shown on the post. Change it when you make a real update. Empty uses the last edit time." }),
    defineField({ name: "excerpt", type: "text", rows: 3, description: "One or two plain sentences shown in lists.", validation: (r) => r.required().max(300) }),
    defineField({ name: "author", type: "reference", to: [{ type: "author" }], validation: (r) => r.required() }),
    defineField({ name: "categories", type: "array", of: [defineArrayMember({ type: "reference", to: [{ type: "category" }] })] }),
    defineField({
      name: "relatedService",
      title: "Related service page",
      type: "string",
      description: "The post links to this service page automatically.",
      options: { list: [...servicePageSlugs, "online-apply", "design", "easypaisa"].map((slug) => ({ title: slug, value: slug })) },
    }),
    defineField({
      name: "body",
      type: "array",
      validation: (r) => r.required(),
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Paragraph", value: "normal" },
            { title: "Heading 2 (use a question)", value: "h2" },
            { title: "Heading 3", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [{ title: "Bullets", value: "bullet" }, { title: "Numbered", value: "number" }],
          marks: {
            decorators: [{ title: "Bold", value: "strong" }, { title: "Italic", value: "em" }],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [defineField({ name: "href", type: "url", validation: (r) => r.uri({ scheme: ["http", "https", "mailto", "tel"], allowRelative: true }) })],
              },
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", type: "string", description: "Describe the picture for someone who cannot see it.", validation: (r) => r.required() })],
        }),
      ],
    }),
    defineField({ name: "faq", title: "Questions and answers", type: "array", of: [defineArrayMember({ type: "faqItem" })] }),
    defineField({ name: "seo", type: "seo" }),
  ],
  orderings: [{ title: "Newest first", name: "publishedDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "lang", date: "publishedAt" }, prepare: ({ title, subtitle, date }) => ({ title, subtitle: `${subtitle ?? ""} ${date ? new Date(date).toLocaleDateString("en-GB") : "no date"}` }) },
});

export const schemaTypes = [post, author, category, faqItem, seo];
