// Services and starting prices, from docs/business-brief.md (Services and prices).
// Prices are numbers in rupees; `null` means "Ask for a price on WhatsApp".
// Text for every item lives in messages/*.json under Services.items.<slug>.

export type GroupKey = "print" | "forms" | "easypaisa" | "design";

export type ServiceOption = { key: string; price: number | null };

export type Service = {
  slug: string;
  group: GroupKey;
  /** Path without the locale. */
  href: string;
  /** English name used in the WhatsApp order message the shop reads. */
  waName: string;
  /** Options and prices. The first option is the "from" price. */
  options: readonly ServiceOption[];
  /** True when the price is the shop's fee and the official fee is extra. */
  plusOfficialFee?: boolean;
  /** Does a turnaround line exist in the brief? */
  turnaround: boolean;
};

export const services: readonly Service[] = [
  { slug: "flyers-brochures", group: "print", href: "/services/flyers-brochures", waName: "Flyers & brochures", options: [{ key: "base", price: null }], turnaround: false },
  { slug: "business-cards", group: "print", href: "/services/business-cards", waName: "Business cards", options: [{ key: "base", price: 1800 }], turnaround: true },
  { slug: "letterhead", group: "print", href: "/services/letterhead", waName: "Letterhead", options: [{ key: "base", price: null }], turnaround: false },
  { slug: "posters", group: "print", href: "/services/posters", waName: "Posters", options: [{ key: "base", price: null }], turnaround: false },
  { slug: "mugs", group: "print", href: "/services/mugs", waName: "Mug printing", options: [{ key: "simple", price: 700 }, { key: "inner", price: 800 }, { key: "magic", price: 900 }], turnaround: true },
  { slug: "document-printing", group: "print", href: "/services/document-printing", waName: "Document printing", options: [{ key: "bw", price: 10 }, { key: "bw2", price: 15 }, { key: "colour", price: 30 }], turnaround: true },
  { slug: "id-cards", group: "print", href: "/services/id-cards", waName: "ID card printing", options: [{ key: "simple", price: 120 }, { key: "pvc", price: 250 }], turnaround: true },
  { slug: "panaflex", group: "print", href: "/services/panaflex", waName: "Panaflex", options: [{ key: "base", price: 60 }], turnaround: true },
  { slug: "online-apply", group: "forms", href: "/online-apply", waName: "Online apply", options: [{ key: "fee", price: 500 }], plusOfficialFee: true, turnaround: true },
  { slug: "cv-resume", group: "forms", href: "/services/cv-resume", waName: "CV / Resume", options: [{ key: "simple", price: 250 }, { key: "pro", price: 500 }], turnaround: true },
  { slug: "composing", group: "forms", href: "/services/composing", waName: "Composing", options: [{ key: "english", price: 100 }, { key: "urdu", price: 150 }], turnaround: true },
  { slug: "easypaisa", group: "easypaisa", href: "/easypaisa", waName: "Easypaisa help", options: [{ key: "base", price: null }], turnaround: false },
  { slug: "design", group: "design", href: "/design", waName: "Design (logo or posts)", options: [{ key: "logo", price: 2500 }, { key: "social", price: 2500 }, { key: "facebook", price: 4500 }], turnaround: false },
] as const;

/** Slugs that get a page at /services/<slug>. */
export const servicePageSlugs = services
  .filter((s) => s.href.startsWith("/services/"))
  .map((s) => s.slug);

export const groupOrder: readonly GroupKey[] = ["print", "forms", "easypaisa", "design"];

export const byGroup = (group: GroupKey) => services.filter((s) => s.group === group);
export const bySlug = (slug: string) => services.find((s) => s.slug === slug);

/** "Rs 1,800". Figures stay Latin in both languages. */
export const rs = (n: number) => `Rs ${n.toLocaleString("en-US")}`;
