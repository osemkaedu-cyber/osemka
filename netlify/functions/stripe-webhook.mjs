// Stripe → Developers → Webhooks → Add endpoint: https://TWOJA-STRONA.netlify.app/.netlify/functions/stripe-webhook
// Zdarzenia: checkout.session.completed, checkout.session.async_payment_succeeded
// Tylko ten plik (z kluczem serwisowym) może zmienić dostęp ucznia.
import Stripe from 'stripe';
import { admin, RANK, ACCESS_UNTIL, SUBJECTS, accessOf } from '../lib/shared.mjs';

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
  const subject = s.metadata?.subject || 'mat';                 // starsze płatności dotyczyły matematyki
  const subs = subject === 'all' ? SUBJECTS : [subject];
  if (!userId || !['start', 'full'].includes(plan) || !subs.every(x => SUBJECTS.includes(x))) return new Response('Brak danych', { status: 400 });

  const sb = admin();

  // Idempotencja: ta sama sesja zapisana drugi raz = już obsłużona.
  const { error: payErr } = await sb.from('payments').insert({
    id: s.id, user_id: userId, plan, subject, amount: s.amount_total, currency: s.currency, status: 'paid',
  });
  if (payErr && payErr.code !== '23505') { console.error(payErr); return new Response('Błąd zapisu', { status: 500 }); }

  // Dostęp tylko w górę: nigdy nie obniżamy planu ani nie skracamy dostępu bez limitu.
  const { acc, rows } = await accessOf(sb, userId);
  const up = subs.filter(x => RANK[plan] >= RANK[acc[x]]).map(x => ({
    user_id: userId, subject: x, plan,
    until: rows[x] && rows[x].until === null && RANK[rows[x].plan] >= RANK[plan] ? null : ACCESS_UNTIL,
  }));
  if (up.length) {
    const { error } = await sb.from('access').upsert(up, { onConflict: 'user_id,subject' });
    if (error) { console.error(error); return new Response('Błąd nadania dostępu', { status: 500 }); }
  }
  return new Response('ok');
};
