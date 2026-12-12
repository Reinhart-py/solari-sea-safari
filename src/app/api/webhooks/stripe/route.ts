import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db';
import { getStripe, stripeCrypto } from '@/lib/stripe';
import { sendConfirmationEmail } from '@/lib/email';

export const runtime = 'edge';
export const dynamic = 'force-dynamic';

// POST /api/webhooks/stripe — the ONLY place a booking becomes CONFIRMED.
// The signature is verified server-side before any state changes.
export async function POST(req: NextRequest) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) return NextResponse.json({ error: 'Stripe not configured.' }, { status: 503 });

  const payload = await req.text();
  const signature = req.headers.get('stripe-signature') || '';

  let event;
  try {
    event = await stripe.webhooks.constructEventAsync(payload, signature, secret, undefined, stripeCrypto());
  } catch {
    return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 400 });
  }

  const db = getDB();

  if (event.type === 'payment_intent.succeeded') {
    const intent = event.data.object;
    const booking = await db
      .prepare('SELECT * FROM Booking WHERE paymentIntentId = ?1')
      .bind(intent.id)
      .first<Record<string, unknown>>();

    if (booking && booking.status !== 'CONFIRMED') {
      await db.prepare('UPDATE Booking SET status = ?1 WHERE id = ?2').bind('CONFIRMED', booking.id).run();
      await sendConfirmationEmail(String(booking.email), {
        ref: String(booking.ref),
        name: String(booking.name),
        date: String(booking.date),
        time: String(booking.time),
        adults: Number(booking.adults),
        children: Number(booking.children),
        total: Number(booking.totalAmount),
        currency: String(booking.currency),
      });
    }
  }

  if (event.type === 'payment_intent.payment_failed') {
    const intent = event.data.object;
    await db
      .prepare("UPDATE Booking SET status = 'CANCELLED' WHERE paymentIntentId = ?1")
      .bind(intent.id)
      .run();
  }

  return NextResponse.json({ received: true });
}
