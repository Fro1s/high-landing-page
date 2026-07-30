"use client";

import { useEffect } from "react";

/**
 * Fallback para os reveals de scroll. Onde `animation-timeline: view()` existe
 * (Chrome/Edge) o CSS resolve tudo sozinho e este componente não faz nada; nos
 * outros navegadores marca cada `.rv-view` como visível ao entrar em viewport.
 */
export default function RevealOnView() {
  useEffect(() => {
    const supportsViewTimeline =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline: view()");

    if (supportsViewTimeline) return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(".rv-view"),
    );

    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.visible = "true";
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, []);

  return null;
}
