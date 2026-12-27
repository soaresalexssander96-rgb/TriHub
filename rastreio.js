// >>> CONFIGURAÇÃO: cole os códigos aqui. O que estiver vazio fica desligado.
const RASTREIO = {
  ga4: '',            // Google Analytics 4, ex.: 'G-XXXXXXXXXX'
  googleAds: '',      // Tag do Google Ads, ex.: 'AW-123456789'
  adsConversao: '',   // Conversão do clique no WhatsApp, ex.: 'AW-123456789/AbCdEf'
  metaPixel: '',      // Pixel da Meta, só números
  metaServidor: false // true depois de criar META_PIXEL_ID e META_CAPI_TOKEN na Vercel
};

(function () {
  const C = RASTREIO, CHAVE = 'consentimento';
  if (!C.ga4 && !C.googleAds && !C.metaPixel) return; // nada configurado: sem aviso e sem cookies
  let ativo = false;
  const ler = () => { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } };
  const gravar = v => { try { localStorage.setItem(CHAVE, v); } catch (e) {} };
  const script = src => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); };
  const cookie = n => (document.cookie.match('(?:^|; )' + n + '=([^;]*)') || [])[1];

  // Pixel e servidor usam o mesmo id, para a Meta não contar em dobro
  function meta(evento) {
    if (!C.metaPixel) return;
    const id = Date.now() + '-' + Math.random().toString(36).slice(2, 10);
    fbq('track', evento, {}, { eventID: id });
    if (C.metaServidor) fetch('/api/meta', {
      method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ evento, id, url: location.origin + location.pathname, fbp: cookie('_fbp'), fbc: cookie('_fbc') })
    }).catch(() => {});
  }

  function ligar() {
    if (ativo) return; ativo = true;
    const tags = [C.ga4, C.googleAds].filter(Boolean);
    if (tags.length) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag('js', new Date()); tags.forEach(t => gtag('config', t));
      script('https://www.googletagmanager.com/gtag/js?id=' + tags[0]);
    }
    if (C.metaPixel) {
      const f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
      window._fbq = f; f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
      script('https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', C.metaPixel); meta('PageView');
    }
  }

  // todo clique que leva ao WhatsApp conta como contato
  document.addEventListener('click', e => {
    if (!ativo || !e.target.closest('a[href*="wa.me/"]')) return;
    if (window.gtag) {
      if (C.ga4) gtag('event', 'generate_lead', { method: 'whatsapp', send_to: C.ga4 });
      if (C.adsConversao) gtag('event', 'conversion', { send_to: C.adsConversao });
    }
    meta('Contact');
  }, true);

  function aviso() {
    if (document.querySelector('.ck')) return;
    const d = document.createElement('div'); d.className = 'ck'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Aviso de cookies');
    d.innerHTML = '<style>.ck{position:fixed;z-index:60;left:16px;right:16px;bottom:16px;max-width:460px;padding:16px;border-radius:16px;background:#151c28;border:1px solid #2a3547;color:#f2f4f8;font:14px/1.5 Inter,system-ui,sans-serif;box-shadow:0 16px 40px #0009}.ck a{text-decoration:underline}.ck div{display:flex;gap:10px;margin-top:12px}.ck button{flex:1;min-height:44px;border-radius:12px;border:1px solid #3a475c;background:none;color:inherit;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}</style>' +
      'Usamos cookies para medir visitas e anúncios. Você decide. <a href="/privacidade.html">Saiba mais</a><div><button type="button" data-v="nao">Recusar</button><button type="button" data-v="sim">Aceitar</button></div>';
    d.addEventListener('click', e => {
      const v = e.target.dataset.v; if (!v) return;
      const antes = ler(); gravar(v); d.remove();
      if (v === 'sim') ligar(); else if (antes === 'sim') location.reload();
    });
    document.body.appendChild(d);
  }
  document.querySelectorAll('.js-cookies').forEach(b => { b.hidden = false; b.onclick = aviso; });
  const escolha = ler();
  if (escolha === 'sim') ligar(); else if (escolha !== 'nao') aviso();
})();
