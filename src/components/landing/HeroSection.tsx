import Image from "next/image";
import type { CSSProperties } from "react";

const chips = [
  "Custo por processo menor",
  "Prazo previsível",
  "Decisão com dado",
];

export default function HeroSection() {
  return (
    <section className="relative mx-auto max-w-[1240px] px-[clamp(20px,5vw,56px)] pt-[clamp(56px,9vw,116px)] pb-[clamp(40px,6vw,72px)]">
      <div
        className="rv-load mb-[26px] flex items-center gap-2.5"
        style={{ "--rv-dur": ".9s" } as CSSProperties}
      >
        <span className="size-[7px] animate-[blink_2.4s_ease-in-out_infinite] rounded-full bg-accent" />
        <span className="text-[13px] tracking-[.18em] text-fg-nav uppercase">
          Soluções para operações que precisam de resultado
        </span>
      </div>

      <h1
        className="rv-load max-w-[15ch] font-display text-[clamp(44px,7.4vw,96px)] leading-[.98] font-medium tracking-[-.035em] text-balance"
        style={{ "--rv-dur": "1s" } as CSSProperties}
      >
        Resolvemos o problema.{" "}
        <span className="text-accent">A tecnologia é o meio</span>.
      </h1>

      <div
        className="rv-load mt-[clamp(28px,4vw,44px)] grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] items-end gap-[clamp(24px,4vw,56px)]"
        style={{ "--rv-dur": "1.1s" } as CSSProperties}
      >
        <p className="max-w-[48ch] text-[clamp(16px,1.35vw,19px)] leading-[1.62] text-fg-muted text-pretty">
          A HIGH entra pelo problema de negócio: custo alto, prazo
          imprevisível, cliente insatisfeito, e sai com uma solução em
          operação. Diagnóstico em 14 dias, primeiro resultado medido em 30
          dias.
        </p>

        <div className="flex flex-wrap gap-3.5">
          <a
            href="#diagnostico"
            className="inline-flex items-center gap-2.5 rounded-full bg-accent px-[26px] py-4 text-[16px] font-medium text-ink transition-[transform,box-shadow] duration-200 hover:-translate-y-[2px] hover:text-ink hover:shadow-[0_14px_40px_rgba(201,242,77,.3)]"
          >
            Quero meu diagnóstico →
          </a>
          <a
            href="#cases"
            className="inline-flex items-center rounded-full border border-white/16 px-[26px] py-4 text-[16px] text-fg transition-[border-color,background-color] duration-200 hover:border-accent/50 hover:bg-accent/6 hover:text-fg"
          >
            Ver resultados
          </a>
        </div>
      </div>

      <div
        className="rv-load relative mt-[clamp(40px,6vw,76px)]"
        style={{ "--rv-dur": "1.25s" } as CSSProperties}
      >
        <div className="relative h-[clamp(300px,44vw,560px)] animate-[floaty_11s_ease-in-out_infinite] overflow-hidden rounded-[28px] border border-white/8 bg-surface-4">
          <Image
            src="https://picsum.photos/seed/high-op-center/1800/1000?grayscale"
            alt="Centro de operações da HIGH"
            fill
            priority
            sizes="(max-width: 1240px) 100vw, 1240px"
            className="object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(8,9,10,.85)_0%,rgba(8,9,10,0)_48%)]" />
          <div className="pointer-events-none absolute bottom-[clamp(16px,2.5vw,32px)] left-[clamp(16px,2.5vw,32px)] flex flex-wrap gap-2.5">
            {chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-white/14 bg-ink/60 px-4 py-[9px] text-[13px] text-fg-chip backdrop-blur-[8px]"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
