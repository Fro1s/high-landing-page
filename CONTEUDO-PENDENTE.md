# Conteúdo pendente — landing HIGH

## Aplicado

- **Ícone** — `src/app/icon.svg`: H branco em quadrado escuro arredondado (`#08090A`).
- **Faixa de números** — 3 células: `50 usuários ativos` · `3 produtos em produção` · `14 dias tempo médio de entrega` (esta em lime, como o design faz com a última). "Projetos em produção" e "produtos" viraram uma métrica só, já que são a mesma coisa.
- **Cases** — Onde morar · Easy Ticket · Sustentare, com categoria, nome em lime e descrição. Título mudou para "O que já colocamos no ar."
- **Prazos em dias** — Método: `dias 1–14` · `dias 15–28` · `dias 30–120` · contínuo. Modelos: `14 dias`, "a cada 14 dias", "a cada 90 dias". Hero: "diagnóstico em 14 dias, primeiro resultado medido em 30 dias".
- **FAQ porte** — "de 1 a 20 colaboradores".
- **"Mensal"** no Squad — mantido, é modelo de cobrança.
- **Depoimentos** — seguem mock por decisão sua.
- **Formulário** — sem backend. Modelos sem preço.

---

## Falta

### 1. Contato → [src/lib/site.ts](src/lib/site.ts)

| Campo | Hoje |
|---|---|
| **E-mail** | assumi `atendimento@high-development.com.br`; o repo também tinha `contato@highdevelopments.com` — qual é o certo? |
| **LinkedIn** | `#` — preciso da URL |
| Cidade / atuação | removido do footer; quer alguma? |
| CNPJ | removido; exibir o real? |
| Política de privacidade | o footer cita mas não linka |

### 2. Afirmações a confirmar

- **Método** — `dias 1–14` diagnóstico, `dias 15–28` piloto, `dias 30–120` escala. Converti de semanas mantendo a proporção do design; o calendário real é esse?
- **"De 1 a 20 colaboradores"** — entendi como o porte de **cliente** que vocês atendem. Se você quis dizer o tamanho da HIGH, o texto está na pergunta errada.
- **FAQ** — "ambientes segregados, logs de auditoria, LGPD, rodamos dentro da sua nuvem" · "propriedade intelectual sua desde o primeiro commit".
- **Modelos** — "Garantia de 90 dias" e o selo "Mais contratado" no Squad.
- **Form** — "voltamos em até 1 dia útil" · "NDA assinado antes, se preferir".

### 3. Imagens — 8 slots, ainda picsum

Hero (1800×1000) · Método (1200×700) · **Onde morar / Easy Ticket / Sustentare** (900×540 — screenshots dos produtos seriam o ideal) · 3 avatares dos depoimentos (200×200).

### 4. Stack no marquee

TypeScript · Python · n8n · AWS · PostgreSQL · React · Kubernetes · LangGraph · Snowflake · Terraform — bate com o que vocês usam?

### 5. `public/logo-high.png` não existe

A imagem de Open Graph aponta para lá. Copio de `src/assets/logo-high.png`?

### 6. Depoimentos reais (quando houver)

Frase + cargo + setor de cada um, para substituir os 3 mocks.
