import { createClient } from '@supabase/supabase-js';

// Ceny w groszach i data końca dostępu – ustawiasz w Netlify → Site configuration → Environment variables.
export const PRICES = {
  start: Number(process.env.PRICE_START || 7900),   // 79,00 zł
  full:  Number(process.env.PRICE_FULL  || 24900),  // 249,00 zł
};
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
