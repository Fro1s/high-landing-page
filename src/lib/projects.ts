import { whatsappLink } from "./site";

type Base = {
  slug: string;
  name: string;
  sector: string;
  description: string;
  /** Cor do cartão e do palco, tirada da paleta do próprio projeto. */
  stage: string;
};

/** Projeto com capturas reais em public/portfolio/<slug>-<tela>-<n>.webp. */
type Details = {
  /** O trecho entre asteriscos sai em negrito. */
  headline: string;
  challenge: string;
  delivered: string[];
  focus: string;
  shots: [string, string, string];
  /** Atribuição exigida pela licença de algum material do projeto. */
  credit?: { text: string; href: string };
};

/** Sistema sem captura ainda: aparece como cartaz com o nome. */
type PosterProject = Base & { kind: "sistema"; ink: string; shots?: undefined };

/** "site" é demonstrativo; "sistema" está em produção. */
export type DetailedProject = Base & Details & { kind: "site" | "sistema" };

export type Project = PosterProject | DetailedProject;

export const projects: Project[] = [
  {
    kind: "site",
    slug: "convenio",
    name: "Convênio de saúde",
    sector: "Site demonstrativo",
    description:
      "A pessoa escolhe a cidade e todos os botões passam a chamar o WhatsApp da unidade certa.",
    stage: "#14385f",
    headline: "Cada visitante fala com *a unidade da sua cidade*",
    challenge:
      "Com várias unidades, o contato se perde entre telefones. O site precisa explicar o convênio e encaminhar cada pessoa para o lugar certo.",
    delivered: [
      "Seletor de cidade que direciona o WhatsApp",
      "Cartão do conveniado em 3D, com frente e verso",
      "Passo a passo de como funciona o convênio",
      "Serviços e especialidades organizados por área",
    ],
    focus: "Novos conveniados por unidade",
    shots: ["Abertura", "Como funciona", "Serviços"],
  },
  {
    kind: "sistema",
    slug: "easy-ticket",
    name: "Easy Ticket",
    sector: "Venda de ingressos",
    description:
      "Bilheteria online com taxa fixa de 2,5%, mostrada antes da compra. O produtor vende, acompanha e recebe em um só lugar.",
    stage: "#17181d",
    headline: "O ingresso com *a taxa à vista* desde o começo",
    challenge:
      "Taxa alta que só aparece no fim afasta quem compra e reduz a margem de quem produz. A plataforma precisa ser clara para os dois lados.",
    delivered: [
      "Taxa fixa de 2,5%, visível antes da compra",
      "Repasse ao produtor em D+1 no Pix",
      "Painel de vendas em tempo real",
      "Check-in que funciona sem internet",
    ],
    focus: "Mais ingressos vendidos, mais margem para o produtor",
    shots: ["Para produtores", "Recursos", "Como funciona"],
  },
  {
    kind: "site",
    slug: "restaurante",
    name: "Restaurante",
    sector: "Site demonstrativo",
    description:
      "Hambúrguer em 3D que se monta conforme a rolagem, cardápio por categoria e rota até a porta.",
    stage: "#2a1c0b",
    headline: "O lanche *se monta* enquanto a pessoa rola a página",
    challenge:
      "Quem está com fome decide rápido. O site precisa dar água na boca e responder na hora: o que tem, se está aberto e como chegar.",
    delivered: [
      "Hambúrguer em 3D que se monta conforme a rolagem",
      "Cardápio separado por categoria, fácil de ler no celular",
      "Aviso automático de aberto ou fechado",
      "Mapa, rota e WhatsApp a um toque",
    ],
    focus: "Levar gente até a mesa",
    shots: ["Abertura", "Cardápio", "O espaço"],
    credit: {
      text: "Modelo 3D: Burger Realistic (Free), por erebus3d, licença CC BY 4.0",
      href: "https://sketchfab.com/3d-models/burger-realistic-free-18e59d7dbd2243c69f469e0f056f44c4",
    },
  },
  {
    kind: "site",
    slug: "odonto",
    name: "Consultório odontológico",
    sector: "Site demonstrativo",
    description:
      "Cada tratamento explicado com calma, com um botão que já abre a conversa sobre aquele assunto.",
    stage: "#1d4744",
    headline: "O paciente *entende o tratamento* antes de agendar",
    challenge:
      "Na saúde, confiança vem antes do contato. O site precisa ser sóbrio, claro e sem promessa de resultado.",
    delivered: [
      "Tratamentos explicados um a um",
      "WhatsApp com a mensagem pronta sobre o tratamento escolhido",
      "Primeira consulta contada em 3 passos",
      "Horários, endereço e registro profissional à vista",
    ],
    focus: "Avaliações agendadas",
    shots: ["Abertura", "Tratamentos", "Primeira consulta"],
  },
  {
    kind: "sistema",
    slug: "sustentare",
    name: "Sustentare",
    sector: "Publicação digital",
    description:
      "Revista digital com fluxo próprio de publicação e distribuição de conteúdo, do rascunho até a edição no ar.",
    stage: "#c9f24d",
    ink: "#08090a",
  },
];

export const shot = (slug: string, screen: "desktop" | "mobile", index: number) =>
  `/portfolio/${slug}-${screen}-${index}.webp`;

export const interest = (name: string) =>
  whatsappLink(`Olá! Vi o projeto "${name}" no site da HIGH e quero um assim para o meu negócio.`);
