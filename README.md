# TriHub

Site institucional da TriHub: delivery próprio, loja online e Ranking de Vendas para o comércio local.

- `index.html`: página principal
- `ranking-demo.html`: demonstração do Ranking de Vendas (dados fictícios)

Para configurar o nome e o WhatsApp, edite as constantes `BRAND` e `WHATSAPP` no fim do `index.html`.

## Medição e anúncios

- `rastreio.js`: cole no topo os códigos do Google Analytics, Google Ads e Pixel da Meta. Vazio = desligado. Só rodam depois que o visitante aceita os cookies.
- `api/meta.js`: API de Conversões da Meta. Crie `META_PIXEL_ID` e `META_CAPI_TOKEN` nas variáveis de ambiente da Vercel, publique de novo e mude `metaServidor` para `true`. Nunca coloque o token no código.
- `robots.txt` e `sitemap.xml`: usados pelo Google Search Console e Bing Webmaster Tools.
