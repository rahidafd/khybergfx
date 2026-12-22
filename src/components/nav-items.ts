// Main navigation.
export const navItems = [
  { key: "services", href: "/services" },
  { key: "prices", href: "/prices" },
  { key: "onlineApply", href: "/online-apply" },
  { key: "easypaisa", href: "/easypaisa" },
  { key: "contact", href: "/contact" },
] as const;

export type NavItem = { href: string; label: string };

// Extra pages listed in the footer only.
export const footerExtraItems = [
  { key: "blog", href: "/blog" },
  { key: "design", href: "/design" },
  { key: "about", href: "/about" },
  { key: "reviews", href: "/reviews" },
  { key: "credits", href: "/credits" },
] as const;
