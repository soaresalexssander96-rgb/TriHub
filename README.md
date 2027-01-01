# TriHub

Site institucional da TriHub: sites cinematográficos, delivery próprio e páginas de vendas.

- `index.html`: página principal

Para configurar o nome e o WhatsApp, edite as constantes `BRAND` e `WHATSAPP` no fim do `index.html`.

- `admin.html`: área do dono, onde se editam preço, desconto, mensalidade e data da campanha. Grava em `site/oferta` no Firebase da própria TriHub (regras em `firestore.rules`).

- Comparador de custos (`#economia`): as taxas das plataformas ficam em `PLATS`, e a data da consulta em `CONSULTA`, no `index.html`. Conferir a cada poucos meses.
