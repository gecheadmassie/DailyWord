// Daily Word — reminder subscription store (Cloudflare Worker).
// Paste this whole file into your Cloudflare Worker. It needs:
//   KV namespace binding named  SUBS
//   Secret ADMIN_TOKEN  (a long random password; the same value goes into GitHub secrets)
//   Variable ALLOWED_ORIGIN  e.g. https://gecheadmassie.github.io
// It stores only what is needed to deliver reminders: the phone's push address,
// its time zone, chosen times and language. No names, no phone numbers.

export default {
  async fetch(req, env) {
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type,Authorization',
      'Vary': 'Origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, 'Content-Type': 'application/json' } });
    const keyOf = async e => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(e)))]
      .map(b => b.toString(16).padStart(2, '0')).join('');
    const url = new URL(req.url);

    try {
      // A phone turns reminders on or changes its times.
      if (url.pathname === '/sub' && req.method === 'POST') {
        const b = await req.json(), s = b.sub || {};
        if (typeof s.endpoint !== 'string' || !s.endpoint.startsWith('https://') || !s.keys || !s.keys.p256dh || !s.keys.auth)
          return json({ error: 'bad subscription' }, 400);
        // r = the phone's reminder times, e.g. "0900v0,1500p1" (time, v=verse / p=prayer, 1=alarm style). Up to 12.
        const r = String(b.r || '');
        if (!/^\d{4}[vp][01](,\d{4}[vp][01]){0,11}$/.test(r) || r.split(',').some(x => +x.slice(0, 2) > 23 || +x.slice(2, 4) > 59))
          return json({ error: 'bad times' }, 400);
        const tz = String(b.tz || 'UTC').slice(0, 64);
        try { new Intl.DateTimeFormat('en', { timeZone: tz }); } catch { return json({ error: 'bad time zone' }, 400); }
        const meta = { e: s.endpoint, p: s.keys.p256dh, a: s.keys.auth, tz, r, l: ['b', 'a', 'e'].includes(b.lang) ? b.lang : 'b' };
        if (JSON.stringify(meta).length > 1000) return json({ error: 'too long' }, 400);
        await env.SUBS.put(await keyOf(s.endpoint), '1', { metadata: meta });
        return json({ ok: true });
      }
      // A phone turns reminders off.
      if (url.pathname === '/unsub' && req.method === 'POST') {
        const b = await req.json();
        if (typeof b.endpoint === 'string') await env.SUBS.delete(await keyOf(b.endpoint));
        return json({ ok: true });
      }

      // Everything below is only for the GitHub sender (needs ADMIN_TOKEN).
      if (!env.ADMIN_TOKEN || req.headers.get('Authorization') !== 'Bearer ' + env.ADMIN_TOKEN) return json({ error: 'not found' }, 404);
      if (url.pathname === '/list' && req.method === 'GET') {
        const r = await env.SUBS.list({ cursor: url.searchParams.get('cursor') || undefined, limit: 1000 });
        return json({ keys: r.keys.filter(k => !k.name.startsWith('_')).map(k => ({ k: k.name, m: k.metadata })), cursor: r.list_complete ? null : r.cursor });
      }
      // The sender remembers when it last ran, so no reminder is sent twice or skipped.
      if (url.pathname === '/state' && req.method === 'GET') return json(JSON.parse((await env.SUBS.get('_state')) || '{}'));
      if (url.pathname === '/state' && req.method === 'POST') {
        const b = await req.json();
        await env.SUBS.put('_state', JSON.stringify({ t: +b.t || Date.now() }));
        return json({ ok: true });
      }
      if (url.pathname === '/del' && req.method === 'POST') {
        const b = await req.json();
        for (const k of (b.keys || []).slice(0, 500)) if (typeof k === 'string') await env.SUBS.delete(k);
        return json({ ok: true });
      }
    } catch (e) {
      return json({ error: 'server error' }, 500);
    }
    return json({ error: 'not found' }, 404);
  }
};
