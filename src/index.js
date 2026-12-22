// Entrena Lab: sirve la app (carpeta public) y guarda el progreso en la nube con un código personal.
const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, PUT, OPTIONS',
  'access-control-allow-headers': 'content-type',
};
const json = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...CORS } });

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/progreso/')) {
      if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
      const code = decodeURIComponent(url.pathname.slice('/api/progreso/'.length));
      if (!/^[A-Za-z0-9]{12,40}$/.test(code)) return json({ error: 'codigo' }, 400);
      const key = 'p:' + code;
      if (req.method === 'GET') {
        const v = await env.PROGRESO.get(key);
        if (!v) return json({ vacio: true }, 404);
        return new Response(v, { headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...CORS } });
      }
      if (req.method === 'PUT') {
        const body = await req.text();
        if (body.length > 8_000_000) return json({ error: 'grande' }, 413);
        try { const d = JSON.parse(body); if (!d || typeof d !== 'object' || !d.k) throw 0; } catch { return json({ error: 'formato' }, 400); }
        await env.PROGRESO.put(key, body);
        return json({ ok: true, t: Date.now() });
      }
      return json({ error: 'metodo' }, 405);
    }
    return env.ASSETS.fetch(req);
  },
};
