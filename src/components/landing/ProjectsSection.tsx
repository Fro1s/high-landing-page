"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { interest, projects, shot } from "@/lib/projects";
import type { DetailedProject } from "@/lib/projects";
import { useScrollFrame } from "@/lib/useScrollFrame";
import ProjectDialog from "./ProjectDialog";

const last = projects.length - 1;

/** Parte da passagem entre dois projetos fica parada, para dar tempo de olhar. */
const settle = (t: number) => {
  const x = Math.min(1, Math.max(0, (t - 0.25) / 0.5));
  return x * x * (3 - 2 * x);
};

/**
 * O H da marca como poço de elevador: as hastes ficam paradas e os projetos
 * sobem pelo vão. O que está no centro forma a barra do H.
 */
export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [opened, setOpened] = useState<DetailedProject | null>(null);

  const onFrame = useCallback((element: HTMLElement, rect: DOMRect, viewport: number) => {
    const raw = Math.min(1, Math.max(0, -rect.top / (rect.height - viewport))) * last;
    const base = Math.floor(raw);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.style.setProperty("--i", String(calm ? Math.round(raw) : base + settle(raw - base)));
    setActive(Math.round(raw));
  }, []);

  useScrollFrame(sectionRef, onFrame);

  function goTo(index: number) {
    const element = sectionRef.current;
    if (!element) return;
    const top = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + ((element.offsetHeight - window.innerHeight) * index) / last,
      behavior: "smooth",
    });
  }

  return (
    <>
      <section
        id="projetos"
        ref={sectionRef}
        data-pular-na-navegacao
        className="cena relative bg-ink text-paper"
        style={{ height: `${100 + last * 70}svh` }}
      >
        <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-8 pb-6 lg:flex-row lg:items-center lg:gap-[clamp(32px,4.5vw,76px)] lg:px-[max(clamp(20px,4vw,56px),calc(50vw-624px))] lg:py-10">
          <h2 className="larga mb-5 px-5 text-[30px] lg:sr-only">
            O que já <strong>construímos</strong>
          </h2>

          {/* O H */}
          <div aria-hidden className="mx-auto flex min-h-0 w-max flex-1 lg:mx-0 lg:h-full lg:flex-none">
            <div className="h-full w-[var(--haste)] rounded-[clamp(4px,.7vw,10px)] bg-lime" />
            <div className="relative h-full w-[var(--cw)] overflow-hidden">
              <div className="cena-trilho absolute inset-x-0 top-1/2 flex flex-col gap-[var(--vao)] will-change-transform">
                {projects.map((project, index) => (
                  <div
                    key={project.slug}
                    // Atalho do mouse; no teclado, o botão "Ver por dentro" faz o mesmo.
                    onClick={() => (index !== active ? goTo(index) : project.shots && setOpened(project))}
                    className={cn(
                      (index !== active || project.shots) && "cursor-pointer",
                      "relative h-[var(--ch)] w-full flex-none overflow-hidden transition-[opacity,scale] duration-500",
                      index === active ? "border-y-[clamp(5px,.6vw,9px)] border-lime" : "scale-[.86] rounded-[18px] opacity-25",
                    )}
                    style={{ backgroundColor: project.stage }}
                  >
                    {project.shots ? (
                      <Image src={shot(project.slug, "desktop", 0)} alt="" fill sizes="(max-width: 1024px) 86vw, 660px" className="object-cover object-top" />
                    ) : (
                      <span className="larga absolute inset-0 grid place-items-center text-[calc(var(--cw)*.12)]" style={{ color: project.ink }}>
                        <strong>{project.name}</strong>
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="h-full w-[var(--haste)] rounded-[clamp(4px,.7vw,10px)] bg-lime" />
          </div>

          {/* Texto do projeto atual */}
          <div className="mt-4 px-5 lg:mt-0 lg:flex lg:h-full lg:min-w-0 lg:flex-1 lg:flex-col lg:justify-between lg:px-0">
            <p aria-hidden className="larga hidden text-[clamp(28px,2.7vw,42px)] lg:block">
              O que já <strong>construímos</strong>
            </p>

            <div className="grid">
              {projects.map((project, index) => (
                <article
                  key={project.slug}
                  inert={index !== active}
                  className={cn(
                    "col-start-1 row-start-1 flex flex-col items-start transition-opacity duration-300",
                    index === active ? "opacity-100" : "opacity-0",
                  )}
                >
                  <h3 className="larga text-[28px] lg:text-[clamp(30px,2.9vw,46px)]">
                    <strong>{project.name}</strong>
                  </h3>
                  <p className="mt-1.5 text-[15px] text-paper/65">
                    {project.kind === "sistema" ? `Sistema em produção, ${project.sector.toLowerCase()}` : project.sector}
                  </p>
                  <p className="mt-2 max-w-[42ch] text-[15px] leading-[1.45] text-paper/85 text-pretty lg:mt-4 lg:text-[17px] lg:leading-[1.55]">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5 lg:mt-6">
                    <a href={interest(project.name)} target="_blank" rel="noopener noreferrer" className="botao botao-lime botao-menor">
                      Quero um assim
                    </a>
                    {project.shots && (
                      <button type="button" onClick={() => setOpened(project)} aria-haspopup="dialog" className="botao botao-linha botao-menor">
                        Ver por dentro
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-3 flex gap-1 lg:mt-0">
              {projects.map((project, index) => (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Ir para ${project.name}`}
                  aria-current={index === active || undefined}
                  className="group grid h-7 flex-1 place-items-center lg:max-w-[52px]"
                >
                  <span className={cn("h-[4px] w-full transition-colors", index === active ? "bg-lime" : "bg-paper/25 group-hover:bg-paper/60")} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProjectDialog project={opened} onClose={() => setOpened(null)} />
    </>
  );
}
