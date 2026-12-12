type Confirmation = {
  ref: string;
  name: string;
  date: string;
  time: string;
  adults: number;
  children: number;
  total: number;
  currency: string;
};

// Sends a booking confirmation. On the Workers runtime there is no SMTP, so
// this POSTs to an email webhook when EMAIL_WEBHOOK_URL is set (for example a
// Make/Zapier hook or an email API), and otherwise just logs the confirmation.
export async function sendConfirmationEmail(to: string, b: Confirmation) {
  const guests = b.adults + b.children;
  const payload = {
    to,
    subject: `Your Solari Sea Safari booking — ${b.ref}`,
    booking: { ...b, guests },
  };

  const hook = process.env.EMAIL_WEBHOOK_URL;
  if (!hook) {
    console.log('[email] EMAIL_WEBHOOK_URL not set — confirmation logged only:', payload);
    return;
  }

  try {
    await fetch(hook, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    console.error('[email] failed to post confirmation:', err);
  }
}
