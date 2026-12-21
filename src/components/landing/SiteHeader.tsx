"use client";

import { useEffect, useState } from "react";
import { navLinks, SITE, WHATSAPP_DEFAULT } from "@/lib/site";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Some ao descer, para dar espaço ao conteúdo, e volta assim que a pessoa sobe.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 120);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-[60] bg-ink text-paper transition-transform duration-300 focus-within:translate-y-0 ${hidden && !open ? "-translate-y-full" : ""}`}>
      <div>
        <div className="flex items-center justify-between gap-4 px-[clamp(20px,3vw,44px)] py-3.5">
          <a href="#topo" onClick={() => setOpen(false)} aria-label={`${SITE.name}, voltar ao topo`} className="alta text-[34px]">
            {SITE.wordmark}
          </a>

          <nav aria-label="Principal" className="hidden gap-7 lg:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-[15px] font-medium underline-offset-[6px] hover:underline">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="rounded-full px-4 py-2.5 text-[15px] font-medium lg:hidden"
            >
              {open ? "Fechar" : "Menu"}
            </button>
            <a href={WHATSAPP_DEFAULT} target="_blank" rel="noopener noreferrer" className="botao botao-linha botao-menor">
              <span className="sm:hidden">WhatsApp</span>
              <span className="hidden sm:inline">Chamar no WhatsApp</span>
            </a>
          </div>
        </div>

        {open && (
          <nav id="menu-mobile" aria-label="Principal" className="grid h-[calc(100svh-74px)] content-center gap-2 px-5 pb-16 lg:hidden">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="larga py-1.5 text-[38px]">
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
