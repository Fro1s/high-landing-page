import Image from "next/image";
import type { CSSProperties } from "react";

const testimonials = [
  {
    seed: "high-p1",
    quote:
      "Contratamos esperando um projeto e ganhamos um jeito de trabalhar. O diagnóstico já pagou o primeiro trimestre.",
    name: "Marina Vasques",
    role: "COO · Transportadora Nordeste",
    duration: ".9s",
  },
  {
    seed: "high-p2",
    quote:
      "É o único fornecedor que chega na reunião com o número do mês anterior antes de a gente perguntar.",
    name: "Rafael Kimura",
    role: "Head de TI · Grupo Vértice",
    duration: ".95s",
  },
  {
    seed: "high-p3",
    quote:
      "Automatizaram o que meu time odiava fazer. A adesão interna foi imediata — isso raramente acontece.",
    name: "Aline Duarte",
    role: "Diretora Financeira · Prisma Fintech",
    duration: "1s",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,56px)] py-[clamp(56px,8vw,104px)]">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-[18px]">
        {testimonials.map((testimonial) => (
          <blockquote
            key={testimonial.seed}
            className="rv-view flex flex-col justify-between gap-[26px] rounded-[22px] border border-white/9 bg-surface-3 p-[clamp(26px,3vw,36px)]"
            style={
              {
                "--rv-dur": testimonial.duration,
                "--rv-cover": "28%",
              } as CSSProperties
            }
          >
            <p className="font-display text-[clamp(19px,1.9vw,23px)] leading-[1.42] font-normal tracking-[-.015em] text-fg-quote">
              “{testimonial.quote}”
            </p>
            <div className="flex items-center gap-3.5">
              <div className="relative size-[46px] flex-none overflow-hidden rounded-full">
                <Image
                  src={`https://picsum.photos/seed/${testimonial.seed}/200/200?grayscale`}
                  alt={testimonial.name}
                  fill
                  sizes="46px"
                  className="object-cover"
                />
              </div>
              <div>
                <div className="text-[15px] text-fg">{testimonial.name}</div>
                <div className="text-[13.5px] text-fg-meta">
                  {testimonial.role}
                </div>
              </div>
            </div>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
