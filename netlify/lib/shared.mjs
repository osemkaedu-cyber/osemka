import { createClient } from '@supabase/supabase-js';

// Ceny w groszach i data końca dostępu – ustawiasz w Netlify → Site configuration → Environment variables.
// Ceny dotyczą JEDNEGO przedmiotu; PRICE_BUNDLE to pakiet: Pełny ze wszystkich trzech przedmiotów.
export const PRICES = {
  start:  Number(process.env.PRICE_START  || 4900),   // 49,00 zł za przedmiot
  full:   Number(process.env.PRICE_FULL   || 9900),   // 99,00 zł za przedmiot
  bundle: Number(process.env.PRICE_BUNDLE || 22900),  // 229,00 zł za 3 przedmioty
};
export const SUBJECTS = ['mat', 'pol', 'ang'];
export const SUBJ_NAME = { mat: 'Matematyka', pol: 'Język polski', ang: 'Język angielski' };
export const ACCESS_UNTIL = process.env.ACCESS_UNTIL || '2027-08-31';
export const RANK = { free: 0, start: 1, full: 2 };
export const PLAN_NAME = { free: 'Darmowy', start: 'Start', full: 'Pełny' };

export function admin() {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Brak SUPABASE_URL lub SUPABASE_SERVICE_ROLE_KEY w zmiennych środowiskowych.');
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export const today = () => new Date().toISOString().slice(0, 10);
// plan, który faktycznie obowiązuje (po dacie ważności wraca do Darmowego)
export const effectivePlan = p => (p && RANK[p.plan] != null && (!p.plan_until || p.plan_until >= today())) ? p.plan : 'free';

export const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

// Dostęp do przedmiotów: { mat: 'full', pol: 'free', ang: 'start' } – z tabeli access (tylko ważne wpisy).
export async function accessOf(sb, userId) {
  const acc = { mat: 'free', pol: 'free', ang: 'free' }, rows = {};
  const { data, error } = await sb.from('access').select('subject, plan, until').eq('user_id', userId);
  if (error) throw error;
  for (const r of data || []) { rows[r.subject] = r; const p = effectivePlan({ plan: r.plan, plan_until: r.until }); if (RANK[p] > RANK[acc[r.subject]]) acc[r.subject] = p; }
  return { acc, rows };
}
// Kwota do zapłaty (w groszach) za podniesienie dostępu; null = nic do kupienia.
export function quote(acc, subject, plan) {
  const diff = s => RANK[acc[s]] >= 2 ? 0 : PRICES.full - (acc[s] === 'start' ? PRICES.start : 0);
  if (subject === 'all') { const sum = SUBJECTS.reduce((a, s) => a + diff(s), 0); return sum ? Math.min(PRICES.bundle, sum) : null; }
  if (RANK[acc[subject]] >= RANK[plan]) return null;
  return plan === 'full' ? diff(subject) : PRICES.start;
}
