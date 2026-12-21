// Main navigation. The pages behind these paths are built in Phase 3.2.
export const navItems = [
  { key: "services", href: "/services" },
  { key: "prices", href: "/prices" },
  { key: "onlineApply", href: "/online-apply" },
  { key: "easypaisa", href: "/easypaisa" },
  { key: "contact", href: "/contact" },
] as const;

export type NavItem = { href: string; label: string };
