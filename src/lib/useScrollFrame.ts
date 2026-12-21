"use client";

import { useEffect } from "react";
import type { RefObject } from "react";

/**
 * Chama `onFrame` com a posição do elemento a cada quadro em que houve rolagem,
 * só enquanto ele está perto da tela. No máximo uma chamada por quadro.
 * `onFrame` precisa ser estável (declarado fora do componente ou memoizado).
 */
export function useScrollFrame<T extends HTMLElement>(
  ref: RefObject<T | null>,
  onFrame: (element: T, rect: DOMRect, viewport: number) => void,
) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame = 0;

    const run = () => {
      frame = 0;
      onFrame(element, element.getBoundingClientRect(), window.innerHeight);
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(run);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.addEventListener("scroll", request, { passive: true });
        } else {
          window.removeEventListener("scroll", request);
        }
        request();
      },
      { rootMargin: "20% 0px" },
    );

    observer.observe(element);
    window.addEventListener("resize", request);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(frame);
    };
  }, [ref, onFrame]);
}
