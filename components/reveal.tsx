"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Reveals every `.r` element inside it as it scrolls into view.
 * Elements that arrive together are staggered top to bottom.
 */
export function Reveal({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const items = Array.from(node.querySelectorAll<HTMLElement>(".r"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
          .forEach((entry, index) => {
            const item = entry.target as HTMLElement;
            item.style.setProperty("--d", `${index * 120}ms`);
            item.classList.add("is-in");
            observer.unobserve(item);
          });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id={id} className={className}>
      {children}
    </section>
  );
}
