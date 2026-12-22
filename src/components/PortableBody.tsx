import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Image from "next/image";
import { imageUrl, type Post } from "@/sanity/data";

type Block = Post["body"][number];

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="text-h3 mt-10">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-8 font-semibold">{children}</h3>,
    blockquote: ({ children }) => <blockquote className="mt-6 border-s-4 border-accent ps-4 text-muted">{children}</blockquote>,
  },
  list: {
    bullet: ({ children }) => <ul className="mt-4 grid list-disc gap-2 ps-6">{children}</ul>,
    number: ({ children }) => <ol className="mt-4 grid list-decimal gap-2 ps-6">{children}</ol>,
  },
  marks: {
    link: ({ value, children }) => {
      const href: string = value?.href ?? "#";
      const external = /^https?:/.test(href);
      return (
        <a className="link" href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      const src = imageUrl(value, 1200);
      if (!src) return null;
      const dims = String(value.asset?._ref).match(/-(\d+)x(\d+)-/);
      const width = dims ? Number(dims[1]) : 1200;
      const height = dims ? Number(dims[2]) : 800;
      return (
        <figure className="mt-6">
          <Image src={src} alt={value.alt ?? ""} width={width} height={height} unoptimized className="h-auto w-full rounded-image" />
        </figure>
      );
    },
  },
};

// Article body. Paragraph spacing comes from `.article` in globals.css.
export function PortableBody({ value }: { value: Block[] }) {
  return (
    <div className="article max-w-[65ch]">
      <PortableText value={value as never} components={components} />
    </div>
  );
}
