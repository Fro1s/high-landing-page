"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Seções marcadas assim são "puladas" quando o visitante clica num link interno. */
const SELETOR_PULAVEL = "[data-pular-na-navegacao]";

/** Vai e volta suave: começa devagar, acelera e chega devagar. */
const suave = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Rolagem suave (Lenis). Desliga se o usuário prefere menos movimento.
 *
 * Links internos (#secao): seções de rolagem presa que estejam NO CAMINHO (e fora da tela)
 * são recolhidas durante o deslize, então a página vai fluida direto ao destino, sem parar
 * na seção presa. Na chegada elas voltam ao lugar, com a posição compensada no mesmo quadro,
 * sem nenhum salto visível.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.1, autoRaf: true });

    let restaurar: (() => void) | null = null;
    let temporizador = 0;

    const topoAbsoluto = (el: Element) => el.getBoundingClientRect().top + window.scrollY;

    /** Bloco da página que está no meio da tela agora (para manter a tela parada ao mexer no layout). */
    function blocoNoMeio() {
      const meio = window.innerHeight / 2;
      return Array.from(document.querySelectorAll<HTMLElement>("main > section, footer")).find((el) => {
        if (el.style.display === "none") return false;
        const r = el.getBoundingClientRect();
        return r.top <= meio && r.bottom >= meio;
      });
    }

    /** Muda o layout sem a tela "pular": mede um bloco visível antes e depois e compensa a rolagem. */
    function semPular(mudanca: () => void) {
      const ref = blocoNoMeio();
      const antes = ref?.getBoundingClientRect().top ?? 0;
      mudanca();
      lenis.resize();
      const depois = ref?.getBoundingClientRect().top ?? 0;
      if (depois !== antes) lenis.scrollTo(window.scrollY + (depois - antes), { immediate: true, force: true });
    }

    // Roda do mouse e teclado já ficam travados pelo `lock` do Lenis durante o deslize.
    // Só um toque na tela consegue cancelar (e aí o onComplete não é chamado).
    const aoTocar = () => restaurar?.();
    function vigiarInterrupcao(ligar: boolean) {
      if (ligar) window.addEventListener("touchstart", aoTocar, { passive: true });
      else window.removeEventListener("touchstart", aoTocar);
    }

    function irPara(alvo: HTMLElement | null) {
      restaurar?.(); // se ainda havia algo recolhido de um clique anterior, devolve antes

      const margem = alvo ? parseFloat(getComputedStyle(alvo).scrollMarginTop) || 0 : 0;
      const topoAlvo = alvo ? topoAbsoluto(alvo) : 0;
      const descendo = topoAlvo > window.scrollY;
      const telaTopo = window.scrollY;
      const telaFim = window.scrollY + window.innerHeight;

      // seções presas que estão entre a tela atual e o destino, e fora da tela
      const noCaminho = Array.from(document.querySelectorAll<HTMLElement>(SELETOR_PULAVEL)).filter((el) => {
        const topo = topoAbsoluto(el);
        const fim = topo + el.offsetHeight;
        return descendo ? topo >= telaFim && fim <= topoAlvo + 1 : fim <= telaTopo && topo >= topoAlvo - 1;
      });

      if (noCaminho.length) {
        semPular(() => noCaminho.forEach((el) => (el.style.display = "none")));

        restaurar = () => {
          restaurar = null;
          window.clearTimeout(temporizador);
          vigiarInterrupcao(false);
          semPular(() => noCaminho.forEach((el) => (el.style.display = "")));
        };
      }

      const destino = (alvo ? topoAbsoluto(alvo) : 0) - margem;
      const distancia = Math.abs(destino - window.scrollY);
      const duracao = Math.min(1.5, Math.max(0.8, 0.6 + distancia / 2000));

      lenis.scrollTo(destino, {
        duration: duracao,
        easing: suave,
        lock: true,
        force: true,
        onComplete: () => restaurar?.(),
      });

      if (restaurar) {
        // garantias: se um toque cancelar o deslize, o onComplete não vem; devolve mesmo assim
        temporizador = window.setTimeout(() => restaurar?.(), duracao * 1000 + 400);
        // liga depois do clique atual, para o próprio clique não contar como interrupção
        window.setTimeout(() => restaurar && vigiarInterrupcao(true), 0);
      }
    }

    function aoClicar(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const id = decodeURIComponent(link.hash.slice(1));
      const alvo = id ? document.getElementById(id) : null;
      if (id && !alvo) return;

      e.preventDefault();
      irPara(alvo);

      // Ativado pelo teclado (Enter): leva o foco junto, para quem navega sem mouse.
      if (alvo && e.detail === 0) {
        if (!alvo.hasAttribute("tabindex")) alvo.setAttribute("tabindex", "-1");
        alvo.focus({ preventScroll: true });
      }
    }

    document.addEventListener("click", aoClicar);

    return () => {
      restaurar?.();
      document.removeEventListener("click", aoClicar);
      lenis.destroy();
    };
  }, []);

  return null;
}
