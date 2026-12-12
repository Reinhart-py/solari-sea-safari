'use client';
import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SITE } from '@/lib/site';

export default function ContactPage() {
  const [form, setForm] = useState({ type: 'GENERAL', name: '', email: '', phone: '', bookingRef: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    setMessage('');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setStatus('error');
        setMessage(data.error || 'Something went wrong.');
        return;
      }
      setStatus('done');
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  }

  const field = 'w-full border border-navy/15 bg-white px-4 py-3 text-navy outline-none focus:border-navy';
  const label = 'mb-2 block text-[11px] font-semibold uppercase tracking-widest2 text-navy/50';

  return (
    <>
      <Header />
      <main className="bg-mist pt-28 md:pt-36">
        <div className="container-shell grid gap-14 pb-24 md:grid-cols-2">
          <div>
            <p className="kicker">Contact &amp; support</p>
            <h1 className="h-display mt-4 text-4xl md:text-5xl">We&apos;re here to help</h1>
            <p className="mt-5 max-w-md text-navy/65">
              Questions about your booking, dietary needs or a group reservation? Send a message or
              reach us directly.
            </p>
            <ul className="mt-9 space-y-3 text-navy/75">
              <li>
                <a href={`tel:${SITE.phone}`} className="hover:text-navy">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${SITE.whatsapp}`} className="hover:text-navy">
                  WhatsApp us
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-navy">
                  {SITE.email}
                </a>
              </li>
              <li className="text-navy/55">{SITE.address}</li>
            </ul>
          </div>

          {status === 'done' ? (
            <div className="h-fit border border-navy/15 bg-white p-10">
              <p className="kicker">Message sent</p>
              <h2 className="h-display mt-3 text-2xl">Thank you, {form.name || 'friend'}</h2>
              <p className="mt-4 text-navy/65">The team will get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-6">
              <div>
                <label className={label}>Topic</label>
                <select
                  className={field}
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  <option value="GENERAL">General enquiry</option>
                  <option value="BOOKING">About a booking</option>
                  <option value="COMPLAINT">Feedback</option>
                </select>
              </div>
              <div>
                <label className={label}>Full name</label>
                <input className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className={label}>Email</label>
                  <input type="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div>
                  <label className={label}>Phone (optional)</label>
                  <input className={field} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
              </div>
              <div>
                <label className={label}>Booking reference (optional)</label>
                <input className={field} value={form.bookingRef} onChange={(e) => setForm({ ...form, bookingRef: e.target.value })} />
              </div>
              <div>
                <label className={label}>Message</label>
                <textarea className={field} rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
              </div>
              <button type="submit" disabled={status === 'sending'} className="btn-ocean w-full">
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              {message && <p className="text-sm text-gold-dark">{message}</p>}
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
