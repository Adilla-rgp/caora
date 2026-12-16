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
| Os 3 serviços, faixa de capacidades, públicos, "sob consulta" | `data/solutions.ts` |
| Diferenciais, processo, fatos "Sobre", tipos de projeto | `data/content.ts` |
| Página `/saude`: problemas, níveis, LGPD, FAQ, **preços** (`showPrices`) | `data/saude.ts` |
| **Portfólio** (textos, créditos, imagens, publicação) | `data/projects.ts` |
| Cores, fontes e tokens visuais | `app/globals.css` (`@theme`) |
| Política de privacidade (`/privacidade`) e dados do responsável (`legal`) | `app/privacidade/page.tsx` + `config/site.ts` |
| Seção "Academias e estúdios" da home e o mockup | `data/academias.ts` |
| Conversa da demonstração do WhatsApp em `/saude` | `data/saude.ts` (`demoChat`) |
| Medição de visitas e eventos | `components/analytics/SiteAnalytics.tsx` |
| Envio do formulário | `app/api/contact/route.ts` + variáveis de ambiente |

Campos de contato vazios são tratados como "não configurado": o canal some do site e os
CTAs passam a levar ao formulário.

Com `contact.whatsapp.number` preenchido (só dígitos, com DDI e DDD, ex.: `5598999999999`):
os CTAs viram "Falar no WhatsApp", aparecem o botão do topo e o flutuante e o número entra nos dados
estruturados. Os CTAs do conteúdo de `/saude` abrem a conversa com `contact.whatsapp.clinicMessage`.

## Publicação (Vercel)

1. `NEXT_PUBLIC_SITE_URL`: o padrão é `https://caora.vercel.app`. Quando o domínio próprio
   estiver no ar, defina a variável com ele para atualizar canonical, sitemap e Open Graph.
2. Medição: no painel da Vercel, ative **Analytics** no projeto. Ela conta visitas sem
   cookies. Os eventos `whatsapp_click` e `form_submit` só aparecem em plano que inclua
   eventos personalizados.
3. Formulário: configure Resend ou webhook (abaixo) e faça um envio real de teste.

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
