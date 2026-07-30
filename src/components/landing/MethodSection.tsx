import Image from "next/image";
import type { CSSProperties } from "react";

const steps = [
  {
    number: "01",
    title: "Diagnóstico · dias 1–14",
    description:
      "Mapeamos os processos, medimos tempo e custo por etapa e priorizamos por retorno. Você recebe um plano com estimativas, não um orçamento genérico.",
  },
  {
    number: "02",
    title: "Piloto · dias 15–28",
    description:
      "Uma solução real em produção, com escopo fechado. O objetivo é evidência: quanto custo, tempo ou receita mudou de fato.",
  },
  {
    number: "03",
    title: "Escala · dias 30–120",
    description:
      "Levamos o que funcionou para as áreas vizinhas, reaproveitando o que já foi validado — cada nova frente custa menos que a anterior.",
  },
  {
    number: "04",
    title: "Operação assistida · contínuo",
    description:
      "Monitoramento, plantão e evolução. Seu time recebe documentação e treinamento para assumir o que quiser assumir.",
  },
];

export default function MethodSection() {
  return (
    <section
      id="metodo"
      className="scroll-mt-[90px] border-y border-white/6 bg-surface-1"
    >
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,56px)] py-[clamp(56px,8vw,104px)]">
        <div
          className="rv-view grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-[clamp(28px,4vw,64px)]"
          style={{ "--rv-dur": ".9s", "--rv-cover": "26%" } as CSSProperties}
        >
          <div>
            <div className="text-[12.5px] tracking-[.2em] text-accent uppercase">
              02 — Método
            </div>
            <h2 className="mt-3.5 mb-5 max-w-[20ch] font-display text-[clamp(30px,4.2vw,52px)] leading-[1.04] font-medium tracking-[-.03em]">
              Quatro etapas entre a dor e o número no fechamento.
            </h2>
            <p className="mb-[26px] max-w-[40ch] text-[15.5px] leading-[1.62] text-fg-muted">
              Nenhuma etapa avança sem critério de saída acordado. Você sabe o
              que recebe, quando, e como será medido.
            </p>
            <div className="relative h-[clamp(220px,26vw,300px)] overflow-hidden rounded-[20px] border border-white/8 bg-surface-4">
              <Image
                src="https://picsum.photos/seed/high-workshop/1200/700?grayscale"
                alt="Time da HIGH em workshop de diagnóstico"
                fill
                sizes="(max-width: 900px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex gap-5 border-t border-white/9 py-[26px] last:border-b last:border-b-white/9"
              >
                <div className="flex-none pt-1 font-display text-[14px] text-accent">
                  {step.number}
                </div>
                <div>
                  <h3 className="mb-2 font-display text-[20px] font-medium">
                    {step.title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-fg-muted">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
