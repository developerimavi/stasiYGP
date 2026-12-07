"use client";

import { useEffect } from "react";

/**
 * Reveals elements marked with `.reveal` as they scroll into view.
 * Children are staggered by their `data-reveal-i` index (80ms apart).
 * Each element is unobserved once shown, so it doesn't re-animate on the
 * way back up. See DESIGN-SYSTEM.md §3.
 *
 * The hook lives in the layout, which stays mounted across client-side
 * navigation, so it also watches for `.reveal` elements added later. Without
 * that, a page reached by a link or back/forward stays invisible.
 */
export function useReveal() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const delay = Math.min(Number(el.dataset.revealI ?? 0), 6) * 80;
          el.style.transition =
            `opacity 700ms cubic-bezier(.22,1,.36,1) ${delay}ms,` +
            `transform 700ms cubic-bezier(.22,1,.36,1) ${delay}ms`;
          el.style.opacity = "1";
          el.style.transform = "none";
          observer.unobserve(el);
        });
      },
      // No area threshold: a block taller than the screen could never reach it.
      { rootMargin: "0px 0px -8% 0px" }
    );

    const watch = () => {
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
        if (el.style.opacity === "1") return;
        if (reduced) {
          el.style.opacity = "1";
          el.style.transform = "none";
        } else {
          observer.observe(el);
        }
      });
    };

    watch();
    const mutations = new MutationObserver(watch);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);
}
