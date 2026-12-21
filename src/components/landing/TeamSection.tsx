import { BrandH } from "./HeroArt";

export default function TeamSection() {
  return (
    <section id="quem-faz" className="bg-ink text-paper py-[clamp(110px,14vw,220px)]">
      <div className="miolo flex flex-col items-center text-center">
        <h2 className="larga text-[clamp(40px,7vw,108px)]">
          Somos <BrandH className="inline-block size-[.8em] align-[-.1em]" /> dois,
          <br />
          <strong className="text-lime">apaixonados</strong>
          <br />
          por tecnologia
        </h2>
        <p className="mt-10 max-w-[56ch] text-[18px] leading-[1.6] text-paper/80 text-pretty">
          Acreditamos que soluções digitais devem ser simples, intuitivas e
          gerar resultados reais para quem usa. Unimos criatividade,
          conhecimento técnico e visão de negócio para criar aplicações
          enxutas, com foco total na experiência do usuário.
        </p>
      </div>
    </section>
  );
}
