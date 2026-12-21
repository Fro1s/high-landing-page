"use client";

import type { FormEvent } from "react";
import { whatsappLink } from "@/lib/site";

const promises = [
  "Sem apresentação comercial genérica",
  "Você sai com prioridades, mesmo que não feche",
  "NDA assinado antes, se preferir",
];

const fronts = ["Eficiência operacional", "Experiência do cliente", "Receita e novos produtos", "Gestão e previsibilidade", "Ainda não sei"];

// 16px ou mais: abaixo disso o Safari do iOS dá zoom ao focar o campo.
const field =
  "w-full rounded-none border-b border-ink bg-transparent px-1 py-3 text-[18px] font-normal outline-none placeholder:text-ink/65 focus:bg-lime-soft focus-visible:outline-none";

const label = "grid text-[15px] font-semibold";

/** Sem backend: o formulário monta a mensagem e abre a conversa no WhatsApp. */
function openWhatsapp(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const company = value("empresa");
  const message = [
    `Olá! Sou ${value("nome")}${company ? `, da ${company}` : ""}.`,
    `Frente de interesse: ${value("frente")}.`,
    `O que está travando hoje: ${value("processo")}`,
  ].join("\n");
  window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
}

export default function ContactSection() {
  return (
    <section id="contato" className="bg-ink text-ink">
      <div className="curva bg-lime pt-[clamp(110px,16vw,230px)] pb-[clamp(88px,10vw,150px)]">
        <div className="miolo grid gap-x-[clamp(32px,6vw,96px)] gap-y-12 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h2 className="larga titulo">
              Uma conversa de 30 minutos, <strong>um plano de 90 dias</strong>
            </h2>
            <p className="mt-6 max-w-[46ch] text-[18px] leading-[1.55] text-pretty">
              Conte o problema que mais dói hoje. Voltamos em até 1 dia útil com
              uma leitura inicial e as perguntas que ainda faltam.
            </p>
            <ul className="mt-6 grid gap-2 text-[16px] font-medium">
              {promises.map((promise) => (
                <li key={promise}>{promise}</li>
              ))}
            </ul>
          </div>

          <form onSubmit={openWhatsapp} className="grid content-start gap-7 lg:pt-3">
            <label className={label}>
              Nome
              <input name="nome" required autoComplete="name" placeholder="Como te chamamos?" className={field} />
            </label>
            <label className={label}>
              Empresa
              <input name="empresa" autoComplete="organization" placeholder="Nome do seu negócio" className={field} />
            </label>
            <label className={label}>
              Frente de interesse
              <select name="frente" defaultValue="Ainda não sei" className={field}>
                {fronts.map((front) => (
                  <option key={front}>{front}</option>
                ))}
              </select>
            </label>
            <label className={label}>
              O que está travando hoje?
              <textarea name="processo" required rows={3} placeholder="Ex.: atendimento perdido no WhatsApp, planilha refeita todo mês" className={`${field} resize-y`} />
            </label>
            <div>
              <button type="submit" className="botao botao-ink w-full sm:w-auto">
                Continuar no WhatsApp
              </button>
              <p className="mt-3 text-[14px]">Abrimos a conversa com a sua mensagem pronta. É só enviar.</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
