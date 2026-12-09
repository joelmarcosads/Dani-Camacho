# Site da Daniele Camacho — Massoterapia em Itaboraí

React + Vite + Tailwind, com **pré-renderização (SSG)**: cada página sai do build como HTML completo
(conteúdo, title, meta, canonical e JSON-LD já no código-fonte), e o React assume (hidrata) no navegador.

## Comandos
- `npm install`
- `npm run dev` — desenvolvimento (porta 3000)
- `npm run build` — gera `dist/` com todas as páginas, `404.html` e `sitemap.xml`
- `npm run lint` — checagem de tipos

Hospedagem (Cloudflare Pages): comando de build `npm run build`, pasta de saída `dist`.

## Onde editar
| O que | Arquivo |
|---|---|
| Endereço, telefone, horário, Instagram, link da ficha do Google | `src/seo/site.ts` (fonte única, usada também no schema) |
| Textos, FAQ e meta das páginas de serviço e do blog | `src/seo/content.ts` |
| Textos da home (hero, cartões, depoimentos) | `src/data.ts` |
| Dados estruturados (JSON-LD) | `src/seo/schema.ts` |
| `llms.txt`, `robots.txt`, `_headers` | `public/` |

## Nova página de serviço
1. Adicione um item em `services` (`src/seo/content.ts`). A rota, o sitemap, o schema, o menu do rodapé e os links internos são gerados sozinhos.
2. `npm run build`.

## Depoimentos e avaliações do Google
`reviewsData.googleVerified` em `src/data.ts` está `false`. Enquanto estiver assim, o site não mostra nota, contagem nem selo do Google.
Depois de confirmar as avaliações reais, preencha nota e total, troque para `true` e informe `googleProfileUrl` em `src/seo/site.ts`.

## Imagens
Use WebP em larguras responsivas (`public/img/`). A imagem de compartilhamento é `public/img/og-daniele.jpg` (1200×630).
