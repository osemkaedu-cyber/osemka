// POST /.netlify/functions/create-checkout   body: { plan: "start" | "full" }
// Wymaga nagłówka Authorization: Bearer <token z Supabase>. Tworzy płatność Stripe Checkout.
import Stripe from 'stripe';
import { admin, PRICES, RANK, PLAN_NAME, ACCESS_UNTIL, effectivePlan, json } from '../lib/shared.mjs';

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'Metoda niedozwolona.' }, 405);
  try {
    const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
    if (!token) return json({ error: 'Zaloguj się, aby kupić dostęp.' }, 401);

    const sb = admin();
    const { data: { user }, error } = await sb.auth.getUser(token);
    if (error || !user) return json({ error: 'Sesja wygasła – zaloguj się ponownie.' }, 401);

    const { plan } = await req.json().catch(() => ({}));
    if (!['start', 'full'].includes(plan)) return json({ error: 'Nieznany plan.' }, 400);

    const { data: prof } = await sb.from('profiles').select('plan, plan_until').eq('id', user.id).single();
    const current = effectivePlan(prof);
    if (RANK[current] >= RANK[plan]) return json({ error: `Masz już plan ${PLAN_NAME[current]}.` }, 400);

    // Dopłata: ktoś z planem Start płaci za Pełny tylko różnicę.
    const amount = PRICES[plan] - (current === 'start' && plan === 'full' ? PRICES.start : 0);

    const site = process.env.URL || new URL(req.url).origin;
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      // Metody płatności (karta, BLIK, Przelewy24) włączasz w panelu Stripe → Settings → Payment methods.
      line_items: [{
        quantity: 1,
        price_data: {
          currency: 'pln',
          unit_amount: amount,
          product_data: {
            name: `Ósemka – plan ${PLAN_NAME[plan]}${current === 'start' ? ' (dopłata)' : ''}`,
            description: `Dostęp do kursu do ${ACCESS_UNTIL}`,
          },
        },
      }],
      client_reference_id: user.id,
      customer_email: user.email,
      metadata: { user_id: user.id, plan },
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
