import { whatsappLink } from "@/lib/site";

const plans = [
  {
    title: "Diagnóstico",
    pitch: "Para quem precisa saber onde investir primeiro.",
    price: "Menos de 7 dias",
    features: ["Mapa de processos e gargalos", "Estimativa de retorno por frente", "Plano de 90 dias priorizado"],
    cta: "Começar por aqui",
    featured: false,
  },
  {
    title: "Squad dedicado",
    pitch: "Time multidisciplinar alocado no seu roadmap.",
    price: "Mensal",
    features: ["Product, engenharia e dados", "Entregas a cada 14 dias", "Backlog compartilhado e SLA", "Escala ou reduz a cada 90 dias"],
    cta: "Montar meu squad",
    featured: true,
  },
  {
    title: "Escopo fechado",
    pitch: "Quando o problema já está bem definido.",
    price: "Por projeto",
    features: ["Preço e prazo acordados", "Marcos com aceite formal", "Garantia de 90 dias"],
    cta: "Pedir proposta",
    featured: false,
  },
];

export default function PlansSection() {
  return (
    <section id="modelos" className="bg-ink pt-10 text-paper pb-[clamp(96px,11vw,170px)]">
      <div className="miolo">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <h2 className="larga titulo max-w-[14ch]">
            Escolha pelo <strong>ritmo da sua operação</strong>
          </h2>
          <p className="max-w-[38ch] text-[18px] leading-[1.55] text-paper/80 text-pretty">
            Todos incluem diagnóstico, documentação e transferência de
            conhecimento.
          </p>
        </div>

        <div className="mt-[clamp(44px,5vw,80px)] grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.title} className={`flex flex-col rounded-[28px] p-[clamp(26px,2.6vw,42px)] ${plan.featured ? "bg-lime text-ink" : "border border-paper/20 bg-surface"}`}>
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-[18px] font-semibold">{plan.title}</h3>
                {plan.featured && <span className="text-[14px] font-semibold">Mais contratado</span>}
              </div>
              <p className="larga mt-10 text-[clamp(32px,3vw,44px)]">
                <strong>{plan.price}</strong>
              </p>
              <p className="mt-4 max-w-[34ch] text-[16px] leading-[1.5] opacity-80">{plan.pitch}</p>
              <ul className="mt-8 mb-10 text-[16px]">
                {plan.features.map((feature) => (
                  <li key={feature} className="border-t border-current/20 py-3">
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink(`Olá! Vim pelo site da HIGH e tenho interesse no modelo ${plan.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`botao mt-auto ${plan.featured ? "botao-ink" : "botao-linha"}`}
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
