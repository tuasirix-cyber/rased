const crypto = require('crypto');
const kv = require('./_kv.js');
const esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
const h256 = function (s) { return crypto.createHash('sha256').update(String(s)).digest(); };
const LBL = { banned: 'ممنوع', restricted: 'مقيد', allowed: 'مسموح', unknown: 'غير محدد' };
const CSS = 'body{margin:0;background:#0b1220;color:#e8eefc;font-family:system-ui,Tahoma,sans-serif;padding:18px;line-height:1.7}h1{font-size:22px;margin:0 0 4px}h2{font-size:17px;margin:22px 0 8px;color:#8fb4ff}.c{background:#131c30;border:1px solid #243252;border-radius:14px;padding:14px;margin:10px 0}table{width:100%;border-collapse:collapse;font-size:14px}td,th{padding:7px 4px;border-bottom:1px solid #243252;text-align:right}th{color:#8fa3c8;font-weight:600}input,select,button,textarea{font:inherit;border-radius:12px;border:1px solid #243252;background:#0b1220;color:#e8eefc;padding:12px;width:100%;box-sizing:border-box;margin:6px 0}button{background:#2c5282;font-weight:700;border:0}.m{color:#8fa3c8;font-size:13px}.r{color:#ff6b81}.a{color:#ffc043}.g{color:#4ade9a}textarea{height:220px;font-size:13px}';
function page(body) { return '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>تقرير راصد</title><style>' + CSS + '</style></head><body>' + body + '</body></html>'; }
function form(msg) { return page('<h1>تقرير راصد</h1><p class="m">للإدارة فقط</p>' + (msg ? '<p class="r">' + esc(msg) + '</p>' : '') + '<form method="post"><input type="password" name="k" placeholder="رمز التقرير" autocomplete="off"><select name="d"><option value="7">آخر 7 أيام</option><option value="30">آخر 30 يوماً</option><option value="0">الكل</option></select><button type="submit">عرض التقرير</button></form>'); }
function top(map, n) { return Object.keys(map).map(function (k) { return [k, map[k]]; }).sort(function (a, b) { return b[1].c - a[1].c; }).slice(0, n); }
function cls(s) { return s === 'banned' ? 'r' : s === 'restricted' ? 'a' : s === 'allowed' ? 'g' : ''; }
module.exports = async function (req, res) {
  res.setHeader('content-type', 'text/html; charset=utf-8'); res.setHeader('cache-control', 'no-store');
  const admin = process.env.ADMIN_CODE || '';
  if (!admin) return res.status(200).send(page('<h1>التقرير غير مفعّل</h1><p class="m">أضف ADMIN_CODE في إعدادات Vercel ثم أعد النشر.</p>'));
  if (req.method !== 'POST') return res.status(200).send(form(''));
  let b = req.body; if (typeof b === 'string') b = Object.fromEntries(new URLSearchParams(b)); b = b || {};
  if (!crypto.timingSafeEqual(h256(b.k || ''), h256(admin))) return res.status(401).send(form('الرمز غير صحيح'));
  if (!kv.ok()) return res.status(200).send(page('<h1>قاعدة البيانات غير متصلة</h1><p class="m">اربط Upstash Redis بالمشروع ثم أعد النشر.</p>'));
  const days = parseInt(b.d, 10) || 0, since = days ? Date.now() - days * 864e5 : 0;
  const raw = (await kv.cmd(['LRANGE', 'rased:log', 0, 9999], 5000)) || [];
  const ev = []; raw.forEach(function (x) { try { const e = JSON.parse(x); if (e.t >= since) ev.push(e); } catch (e) { } });
  if (!ev.length) return res.status(200).send(page('<h1>تقرير راصد</h1><div class="c">لا توجد فحوصات مسجلة في هذه الفترة.</div>'));
  const all = {}, users = {}, st = { banned: 0, restricted: 0, allowed: 0, unknown: 0 };
  let minT = Infinity, maxT = 0;
  ev.forEach(function (e) {
    const key = String(e.n || '').trim().toLowerCase(); if (!key) return;
    const s = LBL[e.s] ? e.s : 'unknown'; st[s]++; minT = Math.min(minT, e.t); maxT = Math.max(maxT, e.t);
    const a = all[key] = all[key] || { c: 0, n: e.n, s: s }; a.c++; a.s = s;
    const u = users[e.u] = users[e.u] || { c: 0, items: {} }; u.c++;
    const it = u.items[key] = u.items[key] || { c: 0, n: e.n, s: s }; it.c++;
  });
  const d = function (t) { return new Date(t).toLocaleDateString('ar-SA', { timeZone: 'Asia/Riyadh' }); };
  const total = ev.length;
  let txt = 'تقرير راصد (' + d(minT) + ' إلى ' + d(maxT) + ')\nعدد الفحوصات: ' + total + '\nممنوع: ' + st.banned + ' | مقيد: ' + st.restricted + ' | مسموح: ' + st.allowed + '\n\nأكثر الأصناف:\n';
  let html = '<h1>تقرير راصد</h1><p class="m">' + esc(d(minT)) + ' إلى ' + esc(d(maxT)) + '</p>';
  html += '<div class="c">عدد الفحوصات: <b>' + total + '</b><br><span class="r">ممنوع ' + st.banned + '</span> · <span class="a">مقيد ' + st.restricted + '</span> · <span class="g">مسموح ' + st.allowed + '</span></div>';
  html += '<h2>أكثر الأصناف مروراً</h2><div class="c"><table><tr><th>الصنف</th><th>الحالة</th><th>المرات</th></tr>';
  top(all, 10).forEach(function (p, i) { html += '<tr><td>' + esc(p[1].n) + '</td><td class="' + cls(p[1].s) + '">' + LBL[p[1].s] + '</td><td>' + p[1].c + '</td></tr>'; txt += (i + 1) + '. ' + p[1].n + ' (' + LBL[p[1].s] + ') - ' + p[1].c + '\n'; });
  html += '</table></div><h2>حسب الموظف</h2>'; txt += '\nحسب الموظف:\n';
  Object.keys(users).sort(function (a, b) { return users[b].c - users[a].c; }).forEach(function (name) {
    const u = users[name]; html += '<div class="c"><b>' + esc(name) + '</b> <span class="m">(' + u.c + ' فحص)</span><table>'; txt += '- ' + name + ' (' + u.c + ' فحص)\n';
    top(u.items, 1000).forEach(function (p) { html += '<tr><td>' + esc(p[1].n) + '</td><td class="' + cls(p[1].s) + '">' + LBL[p[1].s] + '</td><td>' + p[1].c + '</td></tr>'; txt += '   ' + p[1].n + ' (' + LBL[p[1].s] + ') - ' + p[1].c + '\n'; });
    html += '</table></div>';
  });
  txt += '\nملاحظة: الأسماء من تقدير النظام وقد تختلف صياغتها بين فحص وآخر.';
  html += '<h2>نص جاهز للنسخ</h2><textarea readonly>' + esc(txt) + '</textarea><p class="m">الأسماء من تقدير الذكاء الاصطناعي، وقد تتكرر نفس المادة بصياغات مختلفة. المرجع النهائي هو الفحص الرسمي.</p>';
  res.status(200).send(page(html));
};
