"use client";

import { useRef } from "react";
import { navLinks, SITE, WHATSAPP_DEFAULT } from "@/lib/site";
import { useScrollFrame } from "@/lib/useScrollFrame";

/** A marca cresce até a altura total conforme o rodapé entra na tela. */
function grow(element: HTMLElement, rect: DOMRect, viewport: number) {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progress = calm ? 1 : Math.min(1, Math.max(0, (viewport - rect.top) / rect.height));
  (element.firstElementChild as SVGElement).style.transform = `scaleY(${0.12 + 0.88 * progress})`;
}

const link = "w-fit text-[17px] text-paper/80 transition-colors hover:text-lime";

export default function SiteFooter() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollFrame(ref, grow);

  return (
    <footer className="overflow-hidden bg-ink text-paper">
      <div className="miolo grid gap-10 pt-[clamp(56px,7vw,100px)] pb-14 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <p className="max-w-[34ch] text-[20px] leading-[1.45] text-pretty">{SITE.tagline}</p>
          <p className="mt-6 text-[14px] text-paper/65">
            © {new Date().getFullYear()} {SITE.name}. Todos os direitos reservados.
          </p>
        </div>
        <nav aria-label="Rodapé" className="grid content-start gap-2">
          {navLinks.map((item) => (
            <a key={item.href} href={item.href} className={link}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="grid content-start gap-2">
          <a href={WHATSAPP_DEFAULT} target="_blank" rel="noopener noreferrer" className={link}>
            WhatsApp
          </a>
          <a href={SITE.phoneHref} className={link}>
            {SITE.phone}
          </a>
          <a href={`mailto:${SITE.email}`} className={`${link} break-all`}>
            {SITE.email}
          </a>
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className={link}>
            Instagram
          </a>
        </div>
      </div>

      <div ref={ref} aria-hidden className="h-[46vw] max-h-[86svh] w-full">
        <svg viewBox="0 0 980 460" preserveAspectRatio="none" className="size-full origin-bottom fill-lime will-change-transform">
          <path d="M20 0h84v182h72V0h84v460h-84V262h-72v198H20z" />
          <path d="M296 0h84v460h-84z" />
          <path d="M416 110C416 36 462 0 536 0s120 36 120 110v46h-84v-42c0-24-12-36-36-36s-36 12-36 36v232c0 24 12 36 36 36s36-12 36-36v-54h-42v-74h126v242h-60l-8-34c-16 26-44 34-74 34-60 0-98-40-98-110z" />
          <path d="M692 0h84v182h72V0h84v460h-84V262h-72v198h-84z" />
        </svg>
      </div>
    </footer>
  );
}
