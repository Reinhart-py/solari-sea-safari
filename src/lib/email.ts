import nodemailer from 'nodemailer';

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

// Sends a booking confirmation. If SMTP is not configured, the confirmation
// is logged to the server console instead, so the flow still works in dev.
export async function sendConfirmationEmail(to: string, b: Confirmation) {
  const guests = b.adults + b.children;
  const subject = `Your Solari Sea Safari booking — ${b.ref}`;
  const text = [
    `Hi ${b.name},`,
    ``,
    `Your booking is confirmed.`,
    ``,
    `Reference: ${b.ref}`,
    `Date: ${b.date} at ${b.time} (GST)`,
    `Guests: ${guests} (${b.adults} adult, ${b.children} child)`,
    `Total paid: ${b.currency} ${b.total}`,
    ``,
    `We will share your exact meeting pin before the day.`,
    `See you on the water.`,
    ``,
    `Solari Sea Safari, JBR, Dubai`,
  ].join('\n');

  const host = process.env.SMTP_HOST;
  if (!host) {
    console.log('[email] SMTP not configured — confirmation logged only:\n', { to, subject, text });
    return;
  }

  const transport = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      : undefined,
  });

  await transport.sendMail({
    from: process.env.EMAIL_FROM || 'Solari Sea Safari <bookings@solariseasafari.ae>',
    to,
    subject,
    text,
  });
}
