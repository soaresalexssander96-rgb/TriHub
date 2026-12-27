// API de Conversões da Meta. Precisa de META_PIXEL_ID e META_CAPI_TOKEN nas variáveis de ambiente da Vercel.
// Nunca coloque o token no código: este repositório é público.
const EVENTOS = ['PageView', 'Contact'];
const SITE = 'https://www.trihub-gpr.com.br';
const curto = v => typeof v === 'string' && v.length < 300 ? v : undefined;

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  if (req.headers.origin !== SITE) return res.status(403).end();
  const { META_PIXEL_ID: pixel, META_CAPI_TOKEN: token } = process.env;
  if (!pixel || !token) return res.status(503).end();
  let b; try { b = req.body || {}; } catch (e) { return res.status(400).end(); }
  if (!EVENTOS.includes(b.evento) || !curto(b.id)) return res.status(400).end();
  const url = curto(b.url);
  try {
    const r = await fetch(`https://graph.facebook.com/v24.0/${pixel}/events`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ data: [{
        event_name: b.evento, event_id: b.id, event_time: Math.floor(Date.now() / 1000), action_source: 'website',
        event_source_url: url && url.startsWith(SITE) ? url : SITE + '/',
        user_data: {
          client_ip_address: (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || undefined,
          client_user_agent: req.headers['user-agent'], fbp: curto(b.fbp), fbc: curto(b.fbc)
        }
      }] })
    });
    if (!r.ok) console.error('Meta CAPI', r.status, await r.text());
    return res.status(r.ok ? 204 : 502).end();
  } catch (e) { console.error('Meta CAPI', e.message); return res.status(502).end(); }
};
