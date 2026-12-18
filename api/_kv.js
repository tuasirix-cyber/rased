const U = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const T = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
async function cmd(args, ms) {
  if (!U || !T) return null;
  const c = new AbortController();
  const t = setTimeout(function () { c.abort(); }, ms || 1500);
  try {
    const r = await fetch(U, { method: 'POST', headers: { Authorization: 'Bearer ' + T, 'content-type': 'application/json' }, body: JSON.stringify(args), signal: c.signal });
    const j = await r.json();
    return j.result;
  } catch (e) { return null; } finally { clearTimeout(t); }
}
module.exports = { cmd: cmd, ok: function () { return !!(U && T); } };
