"use client";

import { useEffect, useRef } from "react";

// The one signature moment per page (DESIGN.md Motion). The stamp is visible
// by default; when JavaScript runs and the rate card scrolls into view, a
// class plays the 240 ms landing once. Reduced motion: it is simply there.
export function Stamp({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.classList.add("is-landing");
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <p ref={ref} className={`stamp ${className ?? ""}`}>
      {children}
    </p>
  );
}
