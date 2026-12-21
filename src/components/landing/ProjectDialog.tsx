"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { interest, shot } from "@/lib/projects";
import type { DetailedProject } from "@/lib/projects";

type Props = {
  project: DetailedProject | null;
  onClose: () => void;
};

export default function ProjectDialog({ project, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !project || dialog.open) return;
    dialog.showModal();
    contentRef.current?.scrollTo({ top: 0 });
  }, [project]);

  const isSite = project?.kind === "site";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      aria-labelledby="projeto-titulo"
      className="projeto-dialog m-auto h-dvh max-h-none w-full max-w-none overflow-hidden bg-surface text-paper backdrop:bg-ink/85 md:h-[90dvh] md:w-[min(1180px,92vw)] md:rounded-[32px] md:border md:border-paper/20"
    >
      {project && (
        <div className="flex h-full flex-col">
          <div className="flex flex-none items-center justify-between gap-4 border-b border-paper/15 px-[clamp(20px,4vw,52px)] py-4">
            <span className="text-[15px] font-medium">{isSite ? "Projeto demonstrativo" : `${project.name}, sistema em produção`}</span>
            <button type="button" onClick={() => ref.current?.close()} className="botao botao-linha botao-menor">
              Fechar
            </button>
          </div>

          {/* A rolagem fica aqui dentro, para a barra não cobrir os cantos do modal. */}
          <div ref={contentRef} data-lenis-prevent className="barra-fina min-h-0 flex-1 overflow-y-auto overscroll-contain px-[clamp(20px,4vw,52px)] pt-[clamp(28px,3.5vw,48px)] pb-[clamp(36px,5vw,64px)]">
            <h2 id="projeto-titulo" className="larga max-w-[18ch] text-[clamp(34px,5vw,68px)]">
              {project.headline.split("*").map((part, index) => (index % 2 ? <strong key={part}>{part}</strong> : part))}
            </h2>

            <div className="mt-[clamp(28px,4vw,52px)] grid gap-[clamp(28px,5vw,72px)] md:grid-cols-2">
              <div>
                <h3 className="text-[20px] font-bold">O desafio</h3>
                <p className="mt-2 max-w-[52ch] text-[17px] leading-[1.55] text-pretty">{project.challenge}</p>
                <h3 className="mt-6 text-[20px] font-bold">O foco</h3>
                <p className="mt-2 text-[17px]">{project.focus}</p>
              </div>
              <div>
                <h3 className="text-[20px] font-bold">{isSite ? "O que o site faz" : "O que o sistema faz"}</h3>
                <ul className="mt-2 text-[17px] leading-[1.4]">
                  {project.delivered.map((item) => (
                    <li key={item} className="border-b border-paper/15 py-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-[clamp(32px,4vw,52px)] grid gap-[clamp(14px,2.4vw,28px)] rounded-[clamp(16px,2vw,28px)] p-[clamp(14px,3.4vw,44px)]" style={{ backgroundColor: project.stage }}>
              {project.shots.map((label, index) => (
                <Image key={`${project.slug}-${label}`} src={shot(project.slug, "desktop", index)} alt={`${project.name}: ${label} no computador`} width={1440} height={900} sizes="(max-width: 768px) 88vw, 1000px" className="h-auto w-full rounded-[clamp(6px,1vw,14px)]" />
              ))}
              <div className="grid grid-cols-3 gap-[clamp(8px,2.4vw,28px)]">
                {project.shots.map((label, index) => (
                  <Image key={`${project.slug}-${label}`} src={shot(project.slug, "mobile", index)} alt={`${project.name}: ${label} no celular`} width={780} height={1688} sizes="(max-width: 768px) 28vw, 320px" className="h-auto w-full rounded-[clamp(8px,1.6vw,20px)]" />
                ))}
              </div>
            </div>

            {project.credit && (
              <a href={project.credit.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-[13px] text-paper/70 underline underline-offset-2 hover:text-paper">
                {project.credit.text}
              </a>
            )}

            <div className="mt-[clamp(32px,4vw,52px)] flex flex-wrap items-end justify-between gap-6">
              <p className="larga max-w-[20ch] text-[clamp(28px,3.2vw,44px)]">{isSite ? "Um site assim" : "Um sistema assim"}, com a sua marca, em menos de 7 dias.</p>
              <a href={interest(project.name)} target="_blank" rel="noopener noreferrer" className="botao botao-lime">
                Quero um assim
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
