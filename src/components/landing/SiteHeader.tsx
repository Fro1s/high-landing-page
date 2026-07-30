"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";

const navLinks = [
  { label: "Soluções", href: "#servicos" },
  { label: "Método", href: "#metodo" },
  { label: "Cases", href: "#cases" },
  { label: "Modelos", href: "#modelos" },
  { label: "FAQ", href: "#faq" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      id="topo"
      className={cn(
        "sticky top-0 z-[60] w-full border-b backdrop-blur-[14px] transition-[background-color,border-color,box-shadow] duration-300 ease-out",
        scrolled || menuOpen
          ? "border-white/12 bg-ink/[.88] shadow-[0_10px_30px_rgba(0,0,0,.45)]"
          : "border-white/6 bg-ink/55 shadow-none",
      )}
    >
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-[clamp(20px,5vw,56px)] py-4 md:gap-6">
        <a
          href="#topo"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 text-fg hover:text-fg"
        >
          <span className="grid size-[30px] place-items-center rounded-[9px] bg-accent font-display text-[15px] font-bold tracking-[-.02em] text-ink">
            H
          </span>
          <span className="font-display text-[19px] font-semibold tracking-[.16em]">
            {SITE.wordmark}
          </span>
        </a>

        <nav className="hidden items-center gap-[clamp(14px,2.2vw,30px)] md:flex md:flex-wrap">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14.5px] text-fg-nav hover:text-fg"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#diagnostico"
          className="hidden items-center gap-2 rounded-full bg-accent px-5 py-[11px] text-[14.5px] font-medium whitespace-nowrap text-ink transition-[transform,box-shadow] duration-200 hover:-translate-y-[2px] hover:text-ink hover:shadow-[0_10px_30px_rgba(201,242,77,.28)] md:inline-flex"
        >
          Falar com um especialista
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          className="grid size-10 flex-none place-items-center rounded-full border border-white/16 text-fg transition-colors duration-200 hover:border-accent/50 hover:bg-accent/6 md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          >
            {menuOpen ? (
              <>
                <path d="M5.5 5.5l13 13" />
                <path d="M18.5 5.5l-13 13" />
              </>
            ) : (
              <>
                <path d="M3.5 7h17" />
                <path d="M3.5 12h17" />
                <path d="M3.5 17h17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div
          id="menu-mobile"
          className="border-t border-white/8 md:hidden"
        >
          <nav className="mx-auto flex max-w-[1240px] flex-col gap-1 px-[clamp(20px,5vw,56px)] pt-2 pb-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-3 text-[16px] text-fg-nav transition-colors duration-200 hover:bg-white/5 hover:text-fg"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#diagnostico"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-full bg-accent px-5 py-3.5 text-center text-[15px] font-medium text-ink hover:text-ink"
            >
              Falar com um especialista
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
