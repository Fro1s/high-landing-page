import Image from "next/image";
import type { CSSProperties } from "react";

const projects = [
  {
    seed: "high-onde-morar",
    alt: "Interface do Onde morar",
    category: "Moradia estudantil",
    name: "Onde morar",
    description:
      "Plataforma para descobrir e comparar repúblicas disponíveis para morar, reunindo em um só lugar o que antes estava espalhado por grupos e anúncios soltos.",
    duration: ".9s",
  },
  {
    seed: "high-easy-ticket",
    alt: "Interface do Easy Ticket",
    category: "Suporte e atendimento",
    name: "Easy Ticket",
    description:
      "Sistema de tickets para registrar, organizar e priorizar atendimentos, dando ao time uma fila única em vez de demanda chegando por vários canais.",
    duration: ".95s",
  },
  {
    seed: "high-sustentare",
    alt: "Interface do Sustentare",
    category: "Publicação digital",
    name: "Sustentare",
    description:
      "Revista digital com fluxo próprio de publicação e distribuição de conteúdo, do rascunho até a edição no ar.",
    duration: "1s",
  },
];

export default function CasesSection() {
  return (
    <section
      id="cases"
      className="mx-auto max-w-[1240px] scroll-mt-[90px] px-[clamp(20px,5vw,56px)] py-[clamp(56px,8vw,104px)]"
    >
      <div
        className="rv-view mb-[clamp(28px,4vw,44px)]"
        style={{ "--rv-dur": ".9s", "--rv-cover": "26%" } as CSSProperties}
      >
        <div className="text-[12.5px] tracking-[.2em] text-accent uppercase">
          03 — Cases
        </div>
        <h2 className="mt-3.5 max-w-[22ch] font-display text-[clamp(30px,4.2vw,52px)] leading-[1.04] font-medium tracking-[-.03em]">
          O que já colocamos no ar.
        </h2>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-[18px]">
        {projects.map((project) => (
          <article
            key={project.seed}
            className="rv-view flex flex-col overflow-hidden rounded-[22px] border border-white/9 bg-surface-3 transition-[transform,border-color] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-1.5 hover:border-accent/40"
            style={
              {
                "--rv-dur": project.duration,
                "--rv-cover": "30%",
              } as CSSProperties
            }
          >
            <div className="relative h-[210px] bg-surface-4">
              <Image
                src={`https://picsum.photos/seed/${project.seed}/900/540?grayscale`}
                alt={project.alt}
                fill
                sizes="(max-width: 720px) 100vw, 400px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-3.5 p-[clamp(22px,2.4vw,28px)]">
              <span className="self-start rounded-full border border-white/12 px-3 py-1.5 text-[12.5px] text-fg-tag">
                {project.category}
              </span>
              <div className="font-display text-[clamp(26px,3vw,34px)] font-medium tracking-[-.03em] text-accent">
                {project.name}
              </div>
              <p className="text-[15.5px] leading-[1.6] text-fg-body">
                {project.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
