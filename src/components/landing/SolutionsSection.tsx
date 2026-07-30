import type { CSSProperties } from "react";

const solutions = [
  {
    number: "01",
    title: "Eficiência operacional",
    description:
      "Retirar retrabalho, espera e conferência manual do meio do processo. O time continua o mesmo; a capacidade de entrega, não.",
    tags: ["Custo por transação", "Capacidade sem headcount", "Menos erro humano"],
    duration: ".9s",
  },
  {
    number: "02",
    title: "Experiência do cliente",
    description:
      "Encurtar o caminho entre o pedido e a entrega: atendimento mais rápido, cadastro sem fricção, informação no lugar certo antes de o cliente perguntar.",
    tags: ["Tempo de resposta", "Retenção", "NPS"],
    duration: ".95s",
  },
  {
    number: "03",
    title: "Receita e novos produtos",
    description:
      "Colocar no mercado o que o sistema de prateleira não permite: um novo canal, um serviço digital, uma oferta que a concorrência ainda não tem.",
    tags: ["Time to market", "Novos canais", "Ticket médio"],
    duration: "1s",
  },
  {
    number: "04",
    title: "Gestão e previsibilidade",
    description:
      "Enxergar a operação em tempo real e decidir sem esperar o fechamento. Quem responde pelo número passa a acompanhá-lo sozinho.",
    tags: ["Visibilidade", "Previsão", "Risco controlado"],
    duration: "1.05s",
  },
];

export default function SolutionsSection() {
  return (
    <section
      id="servicos"
      className="mx-auto max-w-[1240px] scroll-mt-[90px] px-[clamp(20px,5vw,56px)] pb-[clamp(56px,8vw,104px)]"
    >
      <div
        className="rv-view mb-[clamp(28px,4vw,48px)] flex flex-wrap items-end justify-between gap-6"
        style={{ "--rv-dur": ".9s", "--rv-cover": "26%" } as CSSProperties}
      >
        <div>
          <div className="text-[12.5px] tracking-[.2em] text-accent uppercase">
            01 — Soluções
          </div>
          <h2 className="mt-3.5 max-w-[24ch] font-display text-[clamp(30px,4.2vw,52px)] leading-[1.04] font-medium tracking-[-.03em]">
            Quatro problemas de negócio que resolvemos com frequência.
          </h2>
        </div>
        <p className="max-w-[34ch] text-[15.5px] leading-[1.6] text-fg-muted">
          Não vendemos tecnologia por catálogo. Começamos pelo gargalo de maior
          retorno e escolhemos a ferramenta depois.
        </p>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(270px,100%),1fr))] gap-[18px]">
        {solutions.map((solution) => (
          <article
            key={solution.number}
            className="rv-view relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[22px] border border-white/9 bg-[linear-gradient(180deg,#0e1214_0%,#0a0c0e_100%)] p-[clamp(24px,2.6vw,32px)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-2 hover:border-accent/45 hover:shadow-[0_24px_60px_rgba(0,0,0,.5)]"
            style={
              {
                "--rv-dur": solution.duration,
                "--rv-cover": "30%",
              } as CSSProperties
            }
          >
            <div className="grid size-11 place-items-center rounded-[13px] border border-accent/35 font-display text-[15px] text-accent">
              {solution.number}
            </div>
            <div>
              <h3 className="mb-2.5 font-display text-[22px] font-medium tracking-[-.02em]">
                {solution.title}
              </h3>
              <p className="mb-[18px] text-[15px] leading-[1.6] text-fg-muted">
                {solution.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {solution.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/5 px-3 py-1.5 text-[12.5px] text-fg-tag"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
