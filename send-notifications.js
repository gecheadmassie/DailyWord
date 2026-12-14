// Daily Word — sends the reminders. Run every 15 minutes by GitHub Actions (.github/workflows/notify.yml).
// Each phone has its own list of times (in its own time zone). Every run sends the reminders whose
// time fell between the previous run and now, so nothing is skipped or sent twice even if GitHub is late.
const webpush = require('web-push');
const { WORKER_URL, ADMIN_TOKEN, VAPID_PUBLIC, VAPID_PRIVATE, CONTACT, FORCE_TEST } = process.env;
for (const [k, v] of Object.entries({ WORKER_URL, ADMIN_TOKEN, VAPID_PUBLIC, VAPID_PRIVATE }))
  if (!v) { console.error(`Missing secret ${k}. Add it in GitHub: Settings → Secrets and variables → Actions.`); process.exit(1); }
webpush.setVapidDetails(CONTACT && CONTACT.includes(':') ? CONTACT : 'mailto:' + (CONTACT || 'admin@example.com'), VAPID_PUBLIC, VAPID_PRIVATE);

const base = WORKER_URL.replace(/\/$/, '');
const auth = { Authorization: 'Bearer ' + ADMIN_TOKEN };
const test = FORCE_TEST === 'yes';
const OLD = [9, 11, 13, 15, 18, 21]; // older app versions sent six fixed slots

async function get(path) {
  const r = await fetch(base + path, { headers: auth });
  if (!r.ok) throw new Error(`Could not reach the Worker (${path}, HTTP ${r.status}). Check WORKER_URL and ADMIN_TOKEN.`);
  return r.json();
}
async function post(path, body) {
  return fetch(base + path, { method: 'POST', headers: { ...auth, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
}
async function listAll() {
  let out = [], cursor = null;
  do { const d = await get('/list' + (cursor ? '?cursor=' + encodeURIComponent(cursor) : '')); out = out.concat(d.keys); cursor = d.cursor; } while (cursor);
  return out;
}
// The reminder list of one phone: [{t:'09:00', k:'v', a:0}, ...]
function reminders(m) {
  if (m.r) return m.r.split(',').map(x => ({ t: x.slice(0, 2) + ':' + x.slice(2, 4), k: x[4], a: +x[5] }));
  if (m.s) return [...m.s].map((c, i) => c === '-' ? null : { t: String(OLD[i]).padStart(2, '0') + ':00', k: c, a: 0 }).filter(Boolean);
  return [];
}
// Minutes between UTC and the time zone at a given instant.
function offsetMin(tz, ms) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' })
    .formatToParts(new Date(ms)).map(x => [x.type, x.value]));
  return (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute) - Math.floor(ms / 60000) * 60000) / 60000;
}
// The local calendar date (y, m, d) in a time zone.
function localDate(tz, ms) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date(ms)).map(x => [x.type, x.value]));
  return [+p.year, +p.month - 1, +p.day];
}
// The real moment (UTC ms) when it is hh:mm on that local date in that time zone.
function instant(tz, [y, mo, d], hh, mm) {
  let guess = Date.UTC(y, mo, d, hh, mm);
  for (let k = 0; k < 2; k++) guess = Date.UTC(y, mo, d, hh, mm) - offsetMin(tz, guess) * 60000;
  return guess;
}

(async () => {
  const now = Date.now();
  const state = await get('/state');
  const from = state.t ? Math.max(state.t, now - 60 * 60000) : now - 15 * 60000; // never look back more than 1 hour
  const subs = await listAll(), dead = [];
  let sent = 0, failed = 0;
  const jobs = [];
  for (const { k, m } of subs) {
    if (!m) continue;
    let list = reminders(m).sort((a, b) => a.t.localeCompare(b.t));
    let due = [];
    if (test) due = list.length ? [{ ...list[0], i: 0 }] : [{ t: '09:00', k: 'v', a: 0, i: 0 }];
    else {
      try {
        const days = [...new Set([localDate(m.tz, from), localDate(m.tz, now)].map(JSON.stringify))].map(JSON.parse);
        list.forEach((r, i) => {
          const [hh, mm] = r.t.split(':').map(Number);
          if (days.some(day => { const at = instant(m.tz, day, hh, mm); return at > from && at <= now; })) due.push({ ...r, i });
        });
      } catch { continue; }
    }
    for (const r of due) jobs.push(async () => {
      try {
        await webpush.sendNotification({ endpoint: m.e, keys: { p256dh: m.p, auth: m.a } },
          JSON.stringify({ t: r.t, k: r.k, a: r.a, i: r.i, l: m.l }), { TTL: 3600, urgency: r.a ? 'high' : 'normal' });
        sent++;
      } catch (e) {
        if (e.statusCode === 404 || e.statusCode === 410) dead.push(k); // phone unsubscribed or uninstalled
        else { failed++; console.log('send failed', e.statusCode || e.message); }
      }
    });
  }
  for (let i = 0; i < jobs.length; i += 20) await Promise.all(jobs.slice(i, i + 20).map(f => f())); // 20 at a time
  if (dead.length) await post('/del', { keys: [...new Set(dead)] });
  if (!test) await post('/state', { t: now });
  console.log(`subscribers=${subs.length} sent=${sent} failed=${failed} removed=${new Set(dead).size} window=${new Date(from).toISOString()}→${new Date(now).toISOString()}${test ? ' (test run)' : ''}`);
})().catch(e => { console.error(e.message); process.exit(1); });
