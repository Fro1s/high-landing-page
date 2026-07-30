const plans = [
  {
    title: "Diagnóstico",
    pitch: "Para quem precisa saber onde investir primeiro.",
    price: "14 dias",
    features: [
      "Mapa de processos e gargalos",
      "Estimativa de retorno por frente",
      "Plano de 90 dias priorizado",
    ],
    cta: "Começar por aqui",
    featured: false,
  },
  {
    title: "Squad dedicado",
    pitch: "Time multidisciplinar alocado no seu roadmap.",
    price: "Mensal",
    features: [
      "Product, engenharia e dados",
      "Entregas a cada 14 dias",
      "Backlog compartilhado e SLA",
      "Escala ou reduz a cada 90 dias",
    ],
    cta: "Montar meu squad",
    featured: true,
  },
  {
    title: "Escopo fechado",
    pitch: "Quando o problema já está bem definido.",
    price: "Por projeto",
    features: [
      "Preço e prazo acordados",
      "Marcos com aceite formal",
      "Garantia de 90 dias",
    ],
    cta: "Pedir proposta",
    featured: false,
  },
];

export default function PlansSection() {
  return (
    <section
      id="modelos"
      className="scroll-mt-[90px] border-t border-white/6 bg-surface-1"
    >
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,56px)] py-[clamp(56px,8vw,104px)]">
        <div className="mb-[clamp(28px,4vw,44px)] flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="text-[12.5px] tracking-[.2em] text-accent uppercase">
              05 — Modelos de contratação
            </div>
            <h2 className="mt-3.5 max-w-[22ch] font-display text-[clamp(30px,4.2vw,52px)] leading-[1.04] font-medium tracking-[-.03em]">
              Escolha pelo ritmo da sua operação.
            </h2>
          </div>
          <p className="max-w-[32ch] text-[15.5px] leading-[1.6] text-fg-muted">
            Todos incluem diagnóstico, documentação e transferência de
            conhecimento.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-[18px]">
          {plans.map((plan) =>
            plan.featured ? (
              <div
                key={plan.title}
                className="relative flex flex-col gap-[22px] rounded-[22px] border border-accent/50 bg-[linear-gradient(180deg,rgba(201,242,77,.09)_0%,#0c0f11_60%)] p-[clamp(26px,3vw,34px)] shadow-[0_26px_70px_rgba(0,0,0,.5)] transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="absolute top-[22px] right-[22px] rounded-full bg-accent px-3 py-[5px] text-[12px] font-medium text-ink">
                  Mais contratado
                </span>
                <div>
                  <h3 className="mb-2 font-display text-[21px] font-medium">
                    {plan.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-[#98a0a7]">
                    {plan.pitch}
                  </p>
                </div>
                <div className="font-display text-[32px] font-medium tracking-[-.03em]">
                  {plan.price}
                </div>
                <div className="flex flex-col gap-[11px] text-[14.5px] text-fg-list">
                  {plan.features.map((feature) => (
                    <div key={feature}>{feature}</div>
                  ))}
                </div>
                <a
                  href="#diagnostico"
                  className="mt-auto rounded-full bg-accent px-5 py-[13px] text-center text-[15px] font-medium text-ink hover:text-ink hover:shadow-[0_12px_34px_rgba(201,242,77,.3)]"
                >
                  {plan.cta}
                </a>
              </div>
            ) : (
              <div
                key={plan.title}
                className="flex flex-col gap-[22px] rounded-[22px] border border-white/9 bg-surface-3 p-[clamp(26px,3vw,34px)] transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-white/22"
              >
                <div>
                  <h3 className="mb-2 font-display text-[21px] font-medium">
                    {plan.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-fg-muted">
                    {plan.pitch}
                  </p>
                </div>
                <div className="font-display text-[32px] font-medium tracking-[-.03em]">
                  {plan.price}
                </div>
                <div className="flex flex-col gap-[11px] text-[14.5px] text-fg-tag">
                  {plan.features.map((feature) => (
                    <div key={feature}>{feature}</div>
                  ))}
                </div>
                <a
                  href="#diagnostico"
                  className="mt-auto rounded-full border border-white/18 px-5 py-[13px] text-center text-[15px] text-fg hover:border-accent/50 hover:bg-accent/6 hover:text-fg"
                >
                  {plan.cta}
                </a>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
