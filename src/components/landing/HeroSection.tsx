import type { CSSProperties, ReactNode } from "react";
import { WHATSAPP_DEFAULT } from "@/lib/site";
import { BrandH, Untangle } from "./HeroArt";

function Line({ order, children }: { order: number; children: ReactNode }) {
  return (
    // A folga embaixo evita que a máscara corte as letras com perna (g, p).
    <span className="-mb-[.2em] block overflow-hidden pb-[.2em]">
      <span className="hero-linha flex items-center justify-center gap-[.2em] whitespace-nowrap" style={{ "--atraso": `${order * 0.1}s` } as CSSProperties}>
        {children}
      </span>
    </span>
  );
}

export default function HeroSection() {
  return (
    <section id="topo" className="flex min-h-svh flex-col bg-ink text-paper pt-[92px] pb-[clamp(28px,5vh,56px)]">
      <div className="miolo flex w-full flex-1 flex-col justify-center">
        <h1 className="larga text-center text-[min(11.6vw,13.4svh,124px)]">
          <Line order={0}>
            <span>Resolvemos</span>
            <Untangle className="hidden h-[.74em] w-[2.1em] md:block" />
          </Line>
          <Line order={1}>
            <span>
              o <strong>problema.</strong>
            </span>
          </Line>
          <Line order={2}>
            <span className="text-lime">A tecnologia</span>
          </Line>
          <Line order={3}>
            <span className="text-lime">
              é o <strong>meio.</strong>
            </span>
            <BrandH className="size-[.84em]" />
          </Line>
        </h1>
        <Untangle className="mt-8 block h-[88px] w-full md:hidden" />
      </div>

      <div className="miolo mt-8 flex w-full max-w-[1120px] flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <p className="max-w-[56ch] text-[clamp(16px,1.25vw,18px)] leading-[1.55] text-paper/80 text-pretty">
          A HIGH entra pelo problema de negócio: custo alto, prazo
          imprevisível, cliente insatisfeito, e sai com uma solução em operação.
          Aplicação no ar em menos de 7 dias, primeiro resultado medido em 30
          dias.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <a href={WHATSAPP_DEFAULT} target="_blank" rel="noopener noreferrer" className="botao botao-lime">
            Chamar no WhatsApp
          </a>
          <a href="#projetos" className="botao botao-linha">
            Ver projetos
          </a>
        </div>
      </div>
    </section>
  );
}
