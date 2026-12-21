export const SITE = {
  /** Marca curta usada no wordmark do header e do footer. */
  wordmark: "HIGH",
  name: "HIGH Development",
  domain: "https://www.high-development.com.br",
  email: "atendimento@high-development.com.br",
  phone: "+55 12 99123-1603",
  phoneHref: "tel:+5512991231603",
  whatsapp: "https://wa.me/5512991231603",
  instagram: "https://www.instagram.com/highdevelopments",
  /** TODO: substituir pela URL real da página da empresa. */
  linkedin: "#",
  tagline:
    "Soluções para operações que não podem parar. Entramos pelo problema, entregamos resultado.",
} as const;

/** Link do WhatsApp com a mensagem já escrita. */
export const whatsappLink = (message: string) =>
  `${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_DEFAULT = whatsappLink(
  "Olá! Vim pelo site da HIGH e quero conversar sobre um projeto.",
);

/** Seções da página, usadas no menu e no rodapé. Os ids ficam em cada seção. */
export const navLinks = [
  { label: "Projetos", href: "#projetos" },
  { label: "Soluções", href: "#solucoes" },
  { label: "Método", href: "#metodo" },
  { label: "Quem faz", href: "#quem-faz" },
  { label: "Modelos", href: "#modelos" },
  { label: "Dúvidas", href: "#faq" },
];
