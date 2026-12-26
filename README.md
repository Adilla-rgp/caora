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
| Os 4 serviços e a lista "Para quem construímos" | `data/solutions.ts` |
| Diferenciais, processo, fatos "Sobre", tipos de projeto | `data/content.ts` |
| Página `/saude`: problemas, níveis, privacidade, FAQ, **preços** (`showPrices`) | `data/saude.ts` |
| **Vitrine** (textos, etiqueta, imagens, endereço público, publicação) | `data/projects.ts` |
| Cores, fontes e tokens visuais | `app/globals.css` (`@theme`) |
| Política de privacidade (`/privacidade`) e dados do responsável (`legal`) | `app/privacidade/page.tsx` + `config/site.ts` |
| Seção "Ficha técnica" da home | `data/ficha.ts` |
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
3. Formulário: configure Resend, webhook ou os dois (abaixo) e faça um envio real de teste.

## Formulário de contato

Copie `.env.example` para `.env.local` (e configure as mesmas variáveis na hospedagem):

- **Resend (e-mail):** `RESEND_API_KEY`, `CONTACT_TO_EMAIL` e `CONTACT_FROM_EMAIL` (domínio verificado).
- **Webhook:** `CONTACT_WEBHOOK_URL` e, se o destino pedir, `CONTACT_WEBHOOK_TOKEN`. Com o endereço
  `/api/leads` do Studio OS, cada mensagem vira um lead no sistema.

Com os dois configurados, a mensagem vai para ambos. Basta um receber para o envio dar certo.

Sem nenhum dos dois, a API responde `503 not_configured` e o formulário mostra um aviso —
ele nunca exibe sucesso sem entrega real.

## Vitrine

Os projetos ficam em `data/projects.ts`.

- `url`: endereço público do projeto (ex.: `https://barro.vercel.app`). Vazio, o botão
  "Abrir o site" não aparece; o estudo de caso funciona do mesmo jeito.
- `kind`: etiqueta sempre visível. Projeto próprio ou conceitual nunca aparece como de cliente.
- `techSheet`: PDF em `public/projetos/<slug>/ficha-tecnica.pdf`. Para atualizar, troque o arquivo.
- `page`: a página inteira do projeto (rola dentro da moldura no cartão). `phones`: telas de celular.
- `chapters`: partes do estudo de caso, com clipe (MP4 sem som), imagem ou tira de imagens.
- `facts`: só números que estão na ficha técnica.
- Projetos só aparecem com `published: true`. Sem nenhum, a seção e o item do menu somem.

## Estrutura

```
app/                 rotas, layout, SEO (sitemap, robots, OG image, ícone), API de contato
components/layout    Header, Footer
components/sections  seções da home
components/projects  painéis da vitrine, telas e clipes dos projetos
components/graphics  glifos dos pilares
components/ui        botões, reveal, marquee, wordmark
config/  data/  lib/
```
