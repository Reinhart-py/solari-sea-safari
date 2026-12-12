/// <reference types="@cloudflare/workers-types" />

// Bindings and variables available on the Cloudflare request context.
interface CloudflareEnv {
  DB: D1Database;
  STRIPE_SECRET_KEY?: string;
  STRIPE_WEBHOOK_SECRET?: string;
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?: string;
  EMAIL_WEBHOOK_URL?: string;
  ADMIN_TOKEN?: string;
}
