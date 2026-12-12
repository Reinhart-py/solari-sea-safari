import Stripe from 'stripe';

let cached: Stripe | null | undefined;

// Returns a configured Stripe client, or null when no secret key is set
// (so the app still boots and the public pages render without Stripe).
export function getStripe(): Stripe | null {
  if (cached !== undefined) return cached;
  const key = process.env.STRIPE_SECRET_KEY;
  cached = key ? new Stripe(key, { apiVersion: '2024-06-20' }) : null;
  return cached;
}

// Short, human-friendly booking reference, e.g. "SOL-7F3K9Q".
export function bookingRef(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i++) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `SOL-${out}`;
}
