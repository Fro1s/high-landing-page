import { SITE } from "@/lib/site";

const navLinks = [
  { label: "Soluções", href: "#servicos" },
  { label: "Método", href: "#metodo" },
  { label: "Cases", href: "#cases" },
  { label: "Modelos", href: "#modelos" },
];

const linkClass = "text-[14.5px] text-fg-nav hover:text-fg";

const columnTitleClass =
  "text-[12.5px] tracking-[.18em] text-fg-faint uppercase";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/8 bg-ink">
      <div className="mx-auto grid max-w-[1240px] grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-[clamp(28px,4vw,48px)] px-[clamp(20px,5vw,56px)] pt-[clamp(44px,6vw,72px)] pb-[30px]">
        <div>
          <div className="mb-4 flex items-center gap-2.5">
            <span className="grid size-[30px] place-items-center rounded-[9px] bg-accent font-display text-[15px] font-bold text-ink">
              H
            </span>
            <span className="font-display text-[19px] font-semibold tracking-[.16em]">
              {SITE.wordmark}
            </span>
          </div>
          <p className="max-w-[30ch] text-[14.5px] leading-[1.6] text-fg-meta">
            {SITE.tagline}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <div className={columnTitleClass}>Navegar</div>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <div className={columnTitleClass}>Contato</div>
          <a href={`mailto:${SITE.email}`} className={linkClass}>
            {SITE.email}
          </a>
          <a href={SITE.phoneHref} className={linkClass}>
            {SITE.phone}
          </a>
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            WhatsApp
          </a>
        </div>

        <div className="flex flex-col gap-3">
          <div className={columnTitleClass}>Social</div>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            LinkedIn
          </a>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Instagram
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3.5 border-t border-white/6 px-[clamp(20px,5vw,56px)] pt-[22px] pb-10 text-[13px] text-fg-faint">
        <span>
          © {new Date().getFullYear()} {SITE.name}. Todos os direitos
          reservados.
        </span>
        <span>Política de privacidade</span>
      </div>
    </footer>
  );
}
