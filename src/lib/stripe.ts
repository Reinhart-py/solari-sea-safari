import Stripe from 'stripe';

// Stripe client configured for the Cloudflare Workers runtime: it uses the
// fetch-based HTTP client instead of Node's http module. Returns null when no
// secret key is set, so the app still runs without Stripe.
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  return new Stripe(key, {
    apiVersion: '2024-06-20',
    httpClient: Stripe.createFetchHttpClient(),
  });
}

// Web Crypto provider for verifying webhook signatures on the edge.
export function stripeCrypto() {
  return Stripe.createSubtleCryptoProvider();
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
