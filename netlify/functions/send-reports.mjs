// Zaplanowana funkcja: codziennie o 18:43 UTC (19:43 czasu polskiego zimą, 20:43 latem).
// Wysyła raporty rodzicom uczniów z planem Pełny: w niedzielę (report_freq = 'week') albo codziennie ('day').
// E-maile idą przez Resend (resend.com): ustaw RESEND_API_KEY i REPORT_FROM, np. "Ósemka <raporty@twojadomena.pl>".
import { admin, effectivePlan, today } from '../lib/shared.mjs';

export const config = { schedule: '43 18 * * *' };

const TOPICS = { liczby: 'Liczby i działania', potegi: 'Potęgi i pierwiastki', procenty: 'Procenty', wyrazenia: 'Wyrażenia algebraiczne', rownania: 'Równania i proporcje', figury: 'Figury płaskie', bryly: 'Bryły', dane: 'Statystyka i prawdopodobieństwo' };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// data w strefie Europe/Warsaw jako RRRR-MM-DD
const plDate = (d = new Date()) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Warsaw' }).format(d);
const plWeekday = () => new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Warsaw', weekday: 'short' }).format(new Date());
function weekKeys() {
  const t = new Date(plDate() + 'T12:00:00Z'), wd = (t.getUTCDay() + 6) % 7;
  return [...Array(7)].map((_, i) => { const d = new Date(t); d.setUTCDate(t.getUTCDate() - wd + i); return d.toISOString().slice(0, 10); });
}

function build(name, S, daily) {
  S = S || {};
  const keys = daily ? [plDate()] : weekKeys().filter(k => k <= plDate());
  const act = S.act || {}, solved = keys.reduce((a, k) => a + (act[k] || 0), 0), days = keys.filter(k => act[k]).length;
  const ex = S.ex || [], exP = ex.filter(e => keys.includes(e.d)), last = ex[ex.length - 1], best = ex.length ? Math.max(...ex.map(e => e.p)) : null;
  const rows = Object.entries(TOPICS).map(([id, n]) => { const h = (S.m || {})[id]; const p = h && h.length ? Math.round(h.reduce((a, b) => a + b, 0) / h.length * 100) : null; return { n, p }; });
  const strong = rows.filter(r => r.p != null && r.p >= 80).map(r => r.n), weak = rows.filter(r => r.p != null && r.p < 50).map(r => r.n), todo = rows.filter(r => r.p == null).map(r => r.n);
  const hw = S.hw && S.hw.d === plDate() ? S.hw : null;
  const period = daily ? plDate() : `${keys[0]} – ${weekKeys()[6]}`;
  const tip = weak.length ? `Warto powtórzyć: ${weak.slice(0, 2).join(' i ')}. Korepetytor zadaje z tych działów zadania domowe.`
    : todo.length ? `Warto zacząć działy: ${todo.slice(0, 2).join(' i ')}.` : 'Dobry rytm – warto rozwiązać próbny egzamin bez podpowiedzi.';
  const lines = [
    `Dni nauki: ${days} z ${keys.length}. Seria: ${S.streak || 0} dni z rzędu.`,
    `Rozwiązane zadania: ${solved} w tym okresie, ${S.solved || 0} łącznie.`,
    `Próbne egzaminy: ${exP.length} w tym okresie${last ? `, ostatni wynik ${last.p}/30 (${last.d})` : ''}${best != null ? `, najlepszy ${best}/30` : ''}.`,
    `Zadanie domowe na dziś: ${hw ? `${hw.items.filter(x => x.done).length} z ${hw.items.length}` : 'nieotwarte'}.`,
  ];
  const text = [`Raport postępów – ${name}`, `Okres: ${period}`, '', ...lines.map(l => '• ' + l), '',
    `Mocne strony: ${strong.join(', ') || 'jeszcze brak działów powyżej 80%'}.`, `Do powtórki: ${weak.join(', ') || 'brak działów poniżej 50%'}.`,
    ...(todo.length ? [`Jeszcze nie sprawdzone: ${todo.join(', ')}.`] : []), '', `Zalecenie: ${tip}`].join('\n');
  const html = `<div style="font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#1d1d1f;max-width:560px">
<h2 style="margin:0 0 4px">Raport postępów – ${esc(name)}</h2><p style="color:#6e6e73;margin:0 0 16px">${esc(period)}</p>
<ul>${lines.map(l => `<li>${esc(l)}</li>`).join('')}</ul>
<table style="border-collapse:collapse;width:100%;margin:12px 0">${rows.map(r => `<tr><td style="padding:6px 0;border-bottom:1px solid #e5e5ea">${esc(r.n)}</td><td style="padding:6px 0;border-bottom:1px solid #e5e5ea;text-align:right;color:${r.p == null ? '#6e6e73' : r.p >= 80 ? '#1a8f3c' : r.p >= 50 ? '#b25000' : '#d70015'}"><b>${r.p == null ? '–' : r.p + '%'}</b></td></tr>`).join('')}</table>
<p><b>Zalecenie:</b> ${esc(tip)}</p><p style="color:#6e6e73;font-size:13px">Wiadomość wysłana automatycznie z kursu Ósemka. Częstotliwość raportów uczeń zmienia w panelu ucznia.</p></div>`;
  return { subject: `Ósemka – raport postępów: ${name}, ${period}`, text, html, period };
}

export default async () => {
  if (!process.env.RESEND_API_KEY || !process.env.REPORT_FROM) { console.log('Brak RESEND_API_KEY lub REPORT_FROM – pomijam wysyłkę.'); return; }
  const sb = admin(), sunday = plWeekday() === 'Sun';
  const { data: profs, error } = await sb.from('profiles').select('id, full_name, plan, plan_until, report_to, report_freq').not('report_to', 'is', null);
  if (error) { console.error(error); return; }
  for (const p of profs) {
    if (effectivePlan(p) !== 'full' || p.report_freq === 'off') continue;      // raporty są w planie Pełny
    const daily = p.report_freq === 'day';
    if (!daily && !sunday) continue;
    const { data: pr } = await sb.from('progress').select('data').eq('user_id', p.id).maybeSingle();
    const r = build(p.full_name || 'Uczeń', pr?.data, daily);
    const { data: dup } = await sb.from('reports').select('id').eq('user_id', p.id).eq('period', r.period).maybeSingle();
    if (dup) continue;                                                        // ten okres już wysłany
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.REPORT_FROM, to: [p.report_to], subject: r.subject, html: r.html, text: r.text }),
    });
    if (!res.ok) { console.error('Resend', p.id, res.status, await res.text()); continue; }
    await sb.from('reports').insert({ user_id: p.id, period: r.period, sent_to: p.report_to });
  }
};
