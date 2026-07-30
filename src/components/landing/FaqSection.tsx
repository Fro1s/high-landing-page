const faq = [
  {
    question: "Precisamos trocar nossos sistemas atuais?",
    answer:
      "Quase nunca. Trabalhamos por cima do que existe, via API ou integração assistida. Substituição só entra em pauta quando o custo de manter é comprovadamente maior.",
  },
  {
    question: "Como vocês tratam segurança e dados sensíveis?",
    answer:
      "Ambientes segregados, credenciais sob seu controle, logs de auditoria e adequação à LGPD. Quando exigido, rodamos inteiramente dentro da sua nuvem.",
  },
  {
    question: "E se meu time não tiver disponibilidade?",
    answer:
      "Precisamos de poucas horas por semana de quem conhece o processo. O restante da execução é nosso — inclusive documentação e testes.",
  },
  {
    question: "O código e as automações ficam com quem?",
    answer:
      "Com você. Repositórios, credenciais e propriedade intelectual são seus desde o primeiro commit, sem cláusula de dependência.",
  },
  {
    question: "Vocês atendem empresas de que porte?",
    answer:
      "De 1 a 20 colaboradores. O critério não é tamanho, é ter processo repetitivo com volume suficiente para justificar automação.",
  },
];

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="mx-auto max-w-[1240px] scroll-mt-[90px] px-[clamp(20px,5vw,56px)] py-[clamp(56px,8vw,104px)]"
    >
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-[clamp(28px,4vw,64px)]">
        <div>
          <div className="text-[12.5px] tracking-[.2em] text-accent uppercase">
            06 — Perguntas frequentes
          </div>
          <h2 className="mt-3.5 max-w-[18ch] font-display text-[clamp(30px,4.2vw,52px)] leading-[1.04] font-medium tracking-[-.03em]">
            O que costumam nos perguntar.
          </h2>
        </div>

        <div className="flex flex-col">
          {faq.map((item) => (
            <details
              key={item.question}
              className="border-t border-white/10 last:border-b last:border-b-white/10"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-[22px] text-[17px] text-fg">
                {item.question}
                <span className="text-[20px] text-accent">
                  <span className="faq-plus">+</span>
                  <span className="faq-minus">–</span>
                </span>
              </summary>
              <p className="mb-[22px] pr-10 text-[15px] leading-[1.65] text-fg-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
