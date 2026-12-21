import { navLinks, SITE, WHATSAPP_DEFAULT } from "@/lib/site";

const link = "w-fit text-[17px] text-paper/80 transition-colors hover:text-lime";

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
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
    </footer>
  );
}
