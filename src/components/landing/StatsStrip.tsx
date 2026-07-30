"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

const stats = [
  { value: 50, suffix: "", label: "usuários ativos", accent: false },
  { value: 3, suffix: "", label: "produtos em produção", accent: false },
  { value: 14, suffix: " dias", label: "tempo médio de entrega", accent: true },
];

const DURATION = 1400;

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    let frame = 0;

    const run = () => {
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / DURATION);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent =
          Math.round(value * eased).toLocaleString("pt-BR") + suffix;
        if (progress < 1) frame = requestAnimationFrame(tick);
      };

      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          run();
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.4 },
    );

    el.textContent = `0${suffix}`;
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, suffix]);

  return <span ref={ref}>{`${value.toLocaleString("pt-BR")}${suffix}`}</span>;
}

export default function StatsStrip() {
  return (
    <section className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,56px)] pb-[clamp(56px,8vw,104px)]">
      <div
        className="rv-view grid grid-cols-[repeat(auto-fit,minmax(min(210px,100%),1fr))] gap-px overflow-hidden rounded-[22px] border border-white/8 bg-white/8"
        style={{ "--rv-dur": ".9s", "--rv-cover": "28%" } as CSSProperties}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-surface-2 p-[clamp(26px,3.4vw,38px)]"
          >
            <div
              className={cn(
                "font-display text-[clamp(34px,4.4vw,52px)] font-medium tracking-[-.03em]",
                stat.accent ? "text-accent" : "text-fg",
              )}
            >
              <Counter value={stat.value} suffix={stat.suffix} />
            </div>
            <div className="mt-2 text-[14.5px] text-fg-muted">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
