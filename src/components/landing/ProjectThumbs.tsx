"use client";

import Image from "next/image";
import { useState } from "react";
import { projects, shot } from "@/lib/projects";
import type { DetailedProject } from "@/lib/projects";
import ProjectDialog from "./ProjectDialog";

const showcase = projects.filter((project): project is DetailedProject => Boolean(project.shots));

/** Miniaturas dos projetos: cada uma abre o projeto correspondente. */
export default function ProjectThumbs() {
  const [opened, setOpened] = useState<DetailedProject | null>(null);

  return (
    <div>
      <p className="text-[15px] font-medium">Alguns projetos</p>
      <ul className="mt-3 flex gap-2.5">
        {showcase.map((project) => (
          <li key={project.slug}>
            <button
              type="button"
              onClick={() => setOpened(project)}
              aria-haspopup="dialog"
              aria-label={`Abrir projeto: ${project.name}`}
              title={project.name}
              className="relative block h-[60px] w-[72px] overflow-hidden rounded-[10px] border border-paper/25 bg-surface transition-transform duration-300 hover:-translate-y-1.5 md:h-[72px] md:w-[104px]"
            >
              <Image src={shot(project.slug, "desktop", 0)} alt="" fill sizes="110px" className="object-cover object-top" />
            </button>
          </li>
        ))}
      </ul>
      <ProjectDialog project={opened} onClose={() => setOpened(null)} />
    </div>
  );
}
