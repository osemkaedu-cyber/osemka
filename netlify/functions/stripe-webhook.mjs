// Stripe → Developers → Webhooks → Add endpoint: https://TWOJA-STRONA.netlify.app/.netlify/functions/stripe-webhook
// Zdarzenia: checkout.session.completed, checkout.session.async_payment_succeeded
// Tylko ten plik (z kluczem serwisowym) może zmienić plan ucznia.
import Stripe from 'stripe';
import { admin, RANK, ACCESS_UNTIL, effectivePlan } from '../lib/shared.mjs';

export default async (req) => {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  let event;
  try {
    event = stripe.webhooks.constructEvent(await req.text(), req.headers.get('stripe-signature'), process.env.STRIPE_WEBHOOK_SECRET);
  } catch (e) {
    return new Response('Nieprawidłowy podpis', { status: 400 });
  }

  if (!['checkout.session.completed', 'checkout.session.async_payment_succeeded'].includes(event.type))
    return new Response('ok');

  const s = event.data.object;
  if (s.payment_status !== 'paid') return new Response('ok'); // np. przelew jeszcze w drodze – przyjdzie async_payment_succeeded

  const userId = s.client_reference_id || s.metadata?.user_id;
  const plan = s.metadata?.plan;
  if (!userId || !['start', 'full'].includes(plan)) return new Response('Brak danych', { status: 400 });

  const sb = admin();

  // Idempotencja: ta sama sesja zapisana drugi raz = już obsłużona.
  const { error: payErr } = await sb.from('payments').insert({
    id: s.id, user_id: userId, plan, amount: s.amount_total, currency: s.currency, status: 'paid',
  });
  if (payErr && payErr.code !== '23505') { console.error(payErr); return new Response('Błąd zapisu', { status: 500 }); }

  // Plan tylko w górę: nigdy nie obniżamy dostępu.
  const { data: prof } = await sb.from('profiles').select('plan, plan_until').eq('id', userId).single();
  const current = effectivePlan(prof);
  if (RANK[plan] >= RANK[current]) {
    const until = prof?.plan === 'full' && prof?.plan_until === null ? null : ACCESS_UNTIL;
    const { error } = await sb.from('profiles').update({ plan, plan_until: until }).eq('id', userId);
    if (error) { console.error(error); return new Response('Błąd nadania planu', { status: 500 }); }
  }
  return new Response('ok');
};
