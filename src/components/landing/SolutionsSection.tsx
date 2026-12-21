const solutions = [
  {
    title: "Eficiência operacional",
    description:
      "Retirar retrabalho, espera e conferência manual do meio do processo. O time continua o mesmo; a capacidade de entrega, não.",
    tags: ["Custo por transação", "Capacidade sem headcount", "Menos erro humano"],
  },
  {
    title: "Experiência do cliente",
    description:
      "Encurtar o caminho entre o pedido e a entrega: atendimento mais rápido, cadastro sem fricção, informação no lugar certo antes de o cliente perguntar.",
    tags: ["Tempo de resposta", "Retenção", "NPS"],
  },
  {
    title: "Receita e novos produtos",
    description:
      "Colocar no mercado o que o sistema de prateleira não permite: um novo canal, um serviço digital, uma oferta que a concorrência ainda não tem.",
    tags: ["Time to market", "Novos canais", "Ticket médio"],
  },
  {
    title: "Gestão e previsibilidade",
    description:
      "Enxergar a operação em tempo real e decidir sem esperar o fechamento. Quem responde pelo número passa a acompanhá-lo sozinho.",
    tags: ["Visibilidade", "Previsão", "Risco controlado"],
  },
];

export default function SolutionsSection() {
  return (
    <section id="solucoes" className="bg-ink">
      <div className="curva bg-paper text-ink pt-[clamp(110px,17vw,250px)] pb-[clamp(96px,11vw,170px)]">
        <div className="miolo">
          <h2 className="larga titulo mx-auto max-w-[18ch] text-center">
            Quatro <strong>problemas de negócio</strong> que resolvemos com frequência
          </h2>
          <p className="mx-auto mt-7 max-w-[50ch] text-center text-[18px] leading-[1.55] text-pretty">
            Não vendemos tecnologia por catálogo. Começamos pelo gargalo de
            maior retorno e escolhemos a ferramenta depois.
          </p>

          <div className="mt-[clamp(56px,7vw,110px)] grid gap-px border-y border-ink/20 bg-ink/20 md:grid-cols-2">
            {solutions.map((solution) => (
              <article key={solution.title} className="bg-paper py-[clamp(32px,4vw,60px)] md:odd:pr-[clamp(28px,4vw,64px)] md:even:pl-[clamp(28px,4vw,64px)]">
                <h3 className="larga text-[clamp(26px,2.5vw,38px)]">
                  <strong>{solution.title}</strong>
                </h3>
                <p className="mt-4 max-w-[48ch] text-[17px] leading-[1.6] text-pretty">{solution.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2 text-[14px] font-medium">
                  {solution.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-ink/30 px-3.5 py-1.5">
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
