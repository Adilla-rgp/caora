# Caora — site institucional

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS 4 · Motion · Lucide.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Nome, URL, descrição, **e-mail, WhatsApp, redes sociais**, menu | `config/site.ts` |
| Pilares de soluções, capacidades, públicos | `data/solutions.ts` |
| Diferenciais, processo, fatos "Sobre", tipos de projeto | `data/content.ts` |
| **Portfólio** (textos, créditos, imagens, publicação) | `data/projects.ts` |
| Cores, fontes e tokens visuais | `app/globals.css` (`@theme`) |
| Envio do formulário | `app/api/contact/route.ts` + variáveis de ambiente |

Campos de contato vazios são tratados como "não configurado": o canal some do site e os
CTAs passam a levar ao formulário.

## Formulário de contato

Copie `.env.example` para `.env.local` (e configure as mesmas variáveis na hospedagem):

- **Resend (e-mail):** `RESEND_API_KEY`, `CONTACT_TO_EMAIL` e `CONTACT_FROM_EMAIL` (domínio verificado).
- **ou Webhook:** `CONTACT_WEBHOOK_URL` (Make, Zapier, n8n, Slack, Formspree…).

Sem nenhuma das duas, a API responde `503 not_configured` e o formulário mostra um aviso —
ele nunca exibe sucesso sem entrega real.

## Portfólio

- Projetos só aparecem com `published: true`.
- Imagens reais: coloque em `public/projetos/<slug>/` e preencha `images` (a primeira vira capa).
  Sem imagens, o site usa uma composição abstrata (`components/projects/ProjectCover.tsx`).
- Confirme `role` e `credits` de cada projeto antes de publicar.

## Estrutura

```
app/                 rotas, layout, SEO (sitemap, robots, OG image, ícone), API de contato
components/layout    Header, Footer
components/sections  seções da home
components/projects  cards, capas e mídia de projetos
components/graphics  glifos dos pilares
components/ui        botões, reveal, marquee, wordmark
config/  data/  lib/
```
