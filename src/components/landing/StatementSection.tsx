"use client";

import { useRef } from "react";
import { useScrollFrame } from "@/lib/useScrollFrame";
import ProjectThumbs from "./ProjectThumbs";

/** A cortina limão atravessa a tela enquanto a seção está presa. */
function draw(element: HTMLElement, rect: DOMRect, viewport: number) {
  const progress = -rect.top / (rect.height - viewport);
  const curtain = Math.min(1, Math.max(0, (progress - 0.25) / 0.5));
  element.style.setProperty("--resto", `${(1 - curtain) * 100}%`);
}

const panel = "absolute inset-0 grid place-items-center px-5 text-center";
const phrase = "larga max-w-[17ch] text-[clamp(38px,6.6vw,104px)]";

export default function StatementSection() {
  const ref = useRef<HTMLElement>(null);
  useScrollFrame(ref, draw);

  return (
    <section ref={ref} aria-label="A HIGH em números" data-pular-na-navegacao className="relative h-[230svh] bg-ink text-paper">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className={panel}>
          <p className={phrase}>
            <strong className="text-lime">Mais de 1.000</strong> usuários ativos somando nossos 3 sistemas
          </p>
          <div className="absolute bottom-[clamp(24px,5vh,48px)] left-5 text-left md:right-[clamp(20px,4vw,56px)] md:left-auto">
            <ProjectThumbs />
          </div>
        </div>
        <div className={`${panel} bg-lime text-ink`} style={{ clipPath: "inset(0 var(--resto, 100%) 0 0)" }}>
          <p className={phrase}>
            E a sua aplicação entregue em <strong>menos de 7 dias</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
