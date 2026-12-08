# LPs da Luma Chat

Páginas de venda estáticas, leves e prontas para um único subdomínio (ex.: `lp.<dominio>`).
Cada pasta com `page.mjs` + `style.css` + `app.js` vira uma rota: `crm/` → `/crm/`.

```
lps/
  build.mjs          gera dist/ (minifica CSS/JS, embute no HTML, copia assets, robots/sitemap)
  vercel.json        build, cache de assets, trailing slash
  crm/               LP "lista de espera" (copy v2, 2026-12-08)
    page.mjs         HTML da página (texto exato da copy + mockups em HTML/CSS)
    style.css        mobile first, tokens da marca no :root
    app.js           interações (parallax, spotlight, tilt, magnético, reveal) + rastreio
    assets/          logos .webp, favicon e og.jpg
    _og/             fonte da imagem de compartilhamento (node _og/render.cjs)
```

## Rodar

```bash
cd lps && npm install
SITE_URL=https://lp.seudominio.com.br npm run build   # gera dist/
npm run preview                                        # http://localhost:4173/crm/
```

Variáveis de build (opcionais):

| Variável | Efeito |
|---|---|
| `SITE_URL` | liga `canonical`, `og:url`, URLs absolutas de OG e `sitemap.xml` |
| `PIXEL_ID` | injeta o Pixel da Meta e dispara `ViewContent` ao carregar |

## Nova LP

1. Copie `crm/` para `lps/<slug>/` e edite `page.mjs` (exporta `body()`, `meta` e `APP_URL`), `style.css`, `app.js`.
2. `npm run build`: aparece em `/<slug>/`. Nada mais a configurar no subdomínio.

## Deploy (Vercel)

Projeto novo com **Root Directory = `lps`**. O `vercel.json` já define build e saída. Depois, em *Domains*, adicione o subdomínio e crie o CNAME indicado no DNS.

## Rastreio

Os botões são links simples para a plataforma e **não** repassam parâmetros de URL (decisão da copy). Eventos enviados ao `dataLayer` e ao `fbq` (quando existir):
`cta_click {position}` (valor de `data-cta`), `scroll_depth {percent: 25|50|75|100}`, `faq_open {question}`.

## Imagens do produto

IMG-01 a IMG-15 são **mockups em HTML/CSS com dados fictícios**, usando os rótulos reais do app descritos na copy. Isso mantém a página leve e permite animar. Para trocar por capturas reais da conta demo (recomendação da copy), substitua o `<figure class="mk">` por `<img>` em WebP com `srcset`, `width`/`height` e `loading="lazy"`.

## Performance medida (mobile, 4G lento, CPU 4×)

FCP/LCP ≈ 0,5 s, CLS 0, 5 requisições, HTML 90 KB (23 KB gzip) com CSS e JS embutidos.
Animações usam só `transform`/`opacity`, ficam desligadas com `prefers-reduced-motion` e os efeitos de mouse só rodam em dispositivos com ponteiro fino.

## Modo embutido (servir em `/lp` de outro app)

Gera a LP dentro de um app existente (ex.: `public/lp` do app Next), com links relativos (`/login`) e imagens em caminho absoluto:

```bash
EMBED_DIR=../luma-chat/public/lp BASE_PATH=/lp ROOT_SLUG=crm APP_ORIGIN= \
ASSETS_PATH=/lp/crm/assets SITE_URL=https://lumachat-crm.vercel.app node build.mjs
```

A LP `ROOT_SLUG` sai em `<EMBED_DIR>/index.html`; as imagens em `<EMBED_DIR>/<slug>/assets/`. No app, é preciso reescrever `/lp` para `/lp/index.html` e deixar `/lp` fora do middleware de autenticação.
