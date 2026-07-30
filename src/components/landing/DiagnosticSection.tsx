"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { SITE } from "@/lib/site";

const promises = [
  "Sem apresentação comercial genérica",
  "Você sai com prioridades, mesmo que não feche",
  "NDA assinado antes, se preferir",
];

const fronts = [
  "Eficiência operacional",
  "Experiência do cliente",
  "Receita e novos produtos",
  "Gestão e previsibilidade",
  "Ainda não sei",
];

// text-[16px] no mobile é deliberado: abaixo de 16px o Safari do iOS dá zoom na
// página ao focar o campo. Volta para os 15px do design a partir de md.
const fieldClass =
  "rounded-xl border border-white/12 bg-surface-input px-4 py-3.5 text-[16px] text-fg outline-none focus:border-accent/60 md:text-[15px]";

const labelClass = "grid gap-2 text-[13.5px] text-fg-muted";

export default function DiagnosticSection() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section
      id="diagnostico"
      className="relative scroll-mt-[90px] overflow-hidden border-t border-white/6 bg-surface-1"
    >
      <div className="pointer-events-none absolute bottom-[-320px] left-1/2 -ml-[400px] size-[800px] animate-[pulseGlow_11s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgba(201,242,77,.14),rgba(201,242,77,0)_62%)]" />

      <div className="relative mx-auto grid max-w-[1240px] grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-[clamp(32px,5vw,72px)] px-[clamp(20px,5vw,56px)] py-[clamp(56px,8vw,110px)]">
        <div>
          <div className="text-[12.5px] tracking-[.2em] text-accent uppercase">
            07 — Diagnóstico gratuito
          </div>
          <h2 className="mt-3.5 mb-5 max-w-[18ch] font-display text-[clamp(32px,4.8vw,60px)] leading-[1.02] font-medium tracking-[-.035em]">
            Uma conversa de 30 minutos, um plano de 90 dias.
          </h2>
          <p className="mb-[30px] max-w-[42ch] text-[16px] leading-[1.62] text-fg-muted">
            Conte o problema que mais dói hoje. Voltamos em até 1 dia útil com
            uma leitura inicial e as perguntas que ainda faltam.
          </p>
          <div className="flex flex-col gap-3.5 text-[15px] text-fg-list">
            {promises.map((promise) => (
              <div key={promise} className="flex gap-3">
                <span className="text-accent">—</span>
                {promise}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-surface-3/90 p-[clamp(24px,3vw,36px)] backdrop-blur-[12px]">
          {sent ? (
            <div className="grid place-items-start gap-3.5 py-[30px]">
              <div className="grid size-12 place-items-center rounded-full bg-accent text-[22px] text-ink">
                ✓
              </div>
              <h3 className="font-display text-[26px] font-medium tracking-[-.02em]">
                Recebido. Falamos em até 1 dia útil.
              </h3>
              <p className="text-[15.5px] leading-[1.6] text-fg-muted">
                Enquanto isso, se quiser adiantar: mande o print de um relatório
                ou fluxo que seu time refaz toda semana para {SITE.email}.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4">
              <label className={labelClass}>
                Nome
                <input
                  type="text"
                  name="nome"
                  required
                  placeholder="Como te chamamos?"
                  className={fieldClass}
                />
              </label>

              <label className={labelClass}>
                E-mail corporativo
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="voce@empresa.com.br"
                  className={fieldClass}
                />
              </label>

              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(140px,100%),1fr))] gap-4">
                <label className={labelClass}>
                  Empresa
                  <input
                    type="text"
                    name="empresa"
                    placeholder="Razão social"
                    className={fieldClass}
                  />
                </label>

                <label className={labelClass}>
                  Frente de interesse
                  <select name="frente" className={fieldClass}>
                    {fronts.map((front) => (
                      <option key={front}>{front}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label className={labelClass}>
                Qual processo está travando hoje?
                <textarea
                  name="processo"
                  rows={4}
                  placeholder="Ex.: conferência manual de notas, atendimento por e-mail, fechamento mensal…"
                  className={`${fieldClass} resize-y leading-[1.5]`}
                />
              </label>

              <button
                type="submit"
                className="cursor-pointer rounded-full border-none bg-accent px-[22px] py-4 text-[16px] font-medium text-ink transition-[transform,box-shadow] duration-200 hover:-translate-y-[2px] hover:shadow-[0_14px_40px_rgba(201,242,77,.3)]"
              >
                Solicitar diagnóstico
              </button>

              <p className="text-[12.5px] leading-[1.5] text-fg-meta">
                Seus dados são usados apenas para este contato. Nada de
                newsletter automática.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
