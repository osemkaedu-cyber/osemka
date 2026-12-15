// POST /.netlify/functions/create-checkout   body: { subject: "mat"|"pol"|"ang"|"all", plan: "start"|"full" }
// Wymaga nagłówka Authorization: Bearer <token z Supabase>. Tworzy płatność Stripe Checkout.
import Stripe from 'stripe';
import { admin, PLAN_NAME, ACCESS_UNTIL, SUBJECTS, SUBJ_NAME, accessOf, quote, json } from '../lib/shared.mjs';

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'Metoda niedozwolona.' }, 405);
  try {
    const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
    if (!token) return json({ error: 'Zaloguj się, aby kupić dostęp.' }, 401);

    const sb = admin();
    const { data: { user }, error } = await sb.auth.getUser(token);
    if (error || !user) return json({ error: 'Sesja wygasła – zaloguj się ponownie.' }, 401);

    let { subject = 'mat', plan } = await req.json().catch(() => ({}));
    if (subject === 'all') plan = 'full';
    if (!['start', 'full'].includes(plan)) return json({ error: 'Nieznany plan.' }, 400);
    if (subject !== 'all' && !SUBJECTS.includes(subject)) return json({ error: 'Nieznany przedmiot.' }, 400);

    const { acc } = await accessOf(sb, user.id);
    const amount = quote(acc, subject, plan);
    if (!amount) return json({ error: subject === 'all' ? 'Masz już pełny dostęp do wszystkich przedmiotów.' : `Masz już plan ${PLAN_NAME[acc[subject]]} z tego przedmiotu.` }, 400);

    const upgrade = subject !== 'all' && plan === 'full' && acc[subject] === 'start';
    const name = subject === 'all' ? 'Ósemka – Komplet: Pełny dostęp do 3 przedmiotów'
      : `Ósemka – ${SUBJ_NAME[subject]}, plan ${PLAN_NAME[plan]}${upgrade ? ' (dopłata)' : ''}`;
    const site = process.env.URL || new URL(req.url).origin;
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      // Metody płatności (karta, BLIK, Przelewy24) włączasz w panelu Stripe → Settings → Payment methods.
      line_items: [{ quantity: 1, price_data: { currency: 'pln', unit_amount: amount,
        product_data: { name, description: `Dostęp do kursu do ${ACCESS_UNTIL}` } } }],
      client_reference_id: user.id,
      customer_email: user.email,
      metadata: { user_id: user.id, plan, subject },
      locale: 'pl',
      success_url: `${site}/#platnosc-ok`,
      cancel_url: `${site}/#cennik`,
    });
    return json({ url: session.url });
  } catch (e) {
    console.error(e);
    return json({ error: 'Nie udało się rozpocząć płatności. Spróbuj ponownie za chwilę.' }, 500);
  }
};
