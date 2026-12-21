const steps = [
  {
    title: "Diagnóstico",
    when: "Primeiros dias",
    description:
      "Mapeamos os processos, medimos tempo e custo por etapa e priorizamos por retorno. Você recebe um plano com estimativas, não um orçamento genérico.",
    step: "lg:mt-[210px]",
  },
  {
    title: "Piloto",
    when: "No ar em menos de 7 dias",
    description:
      "Uma solução real em produção, com escopo fechado. O objetivo é evidência: quanto custo, tempo ou receita mudou de fato.",
    step: "lg:mt-[140px]",
  },
  {
    title: "Escala",
    when: "Dias 30 a 120",
    description:
      "Levamos o que funcionou para as áreas vizinhas, reaproveitando o que já foi validado. Cada nova frente custa menos que a anterior.",
    step: "lg:mt-[70px]",
  },
  {
    title: "Operação assistida",
    when: "Contínuo",
    description:
      "Monitoramento, plantão e evolução. Seu time recebe documentação e treinamento para assumir o que quiser assumir.",
    step: "lg:mt-0",
  },
];

const stack = ["TypeScript", "Python", "n8n", "AWS", "PostgreSQL", "React", "Kubernetes", "LangGraph", "Snowflake", "Terraform"];

export default function MethodSection() {
  return (
    <section id="metodo" className="overflow-hidden bg-ink pt-[clamp(96px,11vw,170px)] text-paper">
      <div className="miolo">
        <h2 className="larga titulo max-w-[17ch]">
          Quatro etapas <strong>entre a dor e o número</strong> no fechamento
        </h2>
        <p className="mt-7 max-w-[46ch] text-[18px] leading-[1.55] text-paper/80 text-pretty">
          Nenhuma etapa avança sem critério de saída acordado. Você sabe o que
          recebe, quando, e como será medido.
        </p>

        {/* No computador, cada etapa começa mais alto que a anterior. */}
        <ol className="mt-14 grid gap-x-6 gap-y-12 pb-[clamp(80px,9vw,140px)] lg:mt-6 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className={`border-t-[6px] border-lime pt-5 ${step.step}`}>
              <span aria-hidden className="larga text-[20px] text-lime">
                <strong>{index + 1}</strong>
              </span>
              <h3 className="larga mt-6 text-[clamp(26px,2.1vw,32px)]">
                <strong>{step.title}</strong>
              </h3>
              <p className="mt-2 text-[15px] font-medium text-lime">{step.when}</p>
              <p className="mt-4 max-w-[44ch] text-[16px] leading-[1.55] text-paper/80 text-pretty">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="border-t border-paper/20 py-7">
        <p className="sr-only">Tecnologias que usamos: {stack.join(", ")}.</p>
        <div aria-hidden className="flex w-max animate-[drift_60s_linear_infinite]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-14 pr-14">
              {[...stack, ...stack].map((tech, index) => (
                <span key={index} className="larga text-[24px] whitespace-nowrap text-paper/60">
                  {tech}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
