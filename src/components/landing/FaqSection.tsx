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
      "Precisamos de poucas horas por semana de quem conhece o processo. O restante da execução é nosso, inclusive documentação e testes.",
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
    <section id="faq" className="bg-ink pt-10 text-paper pb-[clamp(110px,14vw,220px)]">
      <div className="miolo grid gap-x-12 gap-y-10 lg:grid-cols-[1fr_1.3fr]">
        <h2 className="larga titulo max-w-[11ch]">
          O que costumam <strong>nos perguntar</strong>
        </h2>
        <div className="self-start border-b border-paper/25">
          {faq.map((item) => (
            <details key={item.question} className="border-t border-paper/25">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[clamp(18px,1.4vw,20px)] leading-[1.3] font-semibold">
                {item.question}
                <span aria-hidden className="faq-sinal flex-none text-[30px] leading-none font-normal transition-transform duration-200">
                  +
                </span>
              </summary>
              <p className="max-w-[62ch] pb-6 text-[17px] leading-[1.55] text-paper/80 text-pretty">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
