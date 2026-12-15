// Alternatywa dla supabase/seed_pola.sql – zakłada konto przez oficjalne API administracyjne.
// Użycie (w katalogu projektu, po `npm install`):
//   SUPABASE_URL=https://xxxx.supabase.co SUPABASE_SERVICE_ROLE_KEY=... node scripts/create-pola.mjs
import { createClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) { console.error('Ustaw SUPABASE_URL i SUPABASE_SERVICE_ROLE_KEY.'); process.exit(1); }
const sb = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

const email = 'mmszydlowskii@gmail.com';
const password = process.env.POLA_PASSWORD || 'Lolek123!';

let { data, error } = await sb.auth.admin.createUser({
  email, password, email_confirm: true,
  user_metadata: { full_name: 'Pola Guz', parent_email: email },
});
let id = data?.user?.id;
if (error) {
  if (!/already/i.test(error.message)) { console.error(error.message); process.exit(1); }
  const { data: list } = await sb.auth.admin.listUsers({ perPage: 1000 });
  id = list.users.find(u => u.email === email)?.id;
  console.log('Konto już istnieje – nadaję tylko plan Pełny.');
}
const { error: e2 } = await sb.from('profiles').upsert({
  id, email, full_name: 'Pola Guz', plan: 'full', plan_until: null, report_to: email,
});
if (e2) { console.error(e2.message); process.exit(1); }
console.log('Gotowe: Pola Guz (' + email + ') ma plan Pełny.');
