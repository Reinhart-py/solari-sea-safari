'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SITE } from '@/lib/site';

type Slot = { id: string; date: string; time: string; remaining: number };

export default function CheckoutPage() {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [date, setDate] = useState('');
  const [slotId, setSlotId] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', phone: '', country: '', requests: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [ref, setRef] = useState('');

  useEffect(() => {
    fetch('/api/slots')
      .then((r) => r.json() as Promise<{ slots: Slot[] }>)
      .then((d) => setSlots(d.slots || []))
      .catch(() => setSlots([]));
  }, []);

  const dates = useMemo(() => [...new Set(slots.map((s) => s.date))], [slots]);
  const times = useMemo(() => slots.filter((s) => s.date === date), [slots, date]);
  const total = SITE.experience.price * (adults + children);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    setMessage('');
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ slotId, adults, children, ...form }),
      });
      const data = (await res.json()) as {
        error?: string;
        booking?: { ref: string; total: number; currency: string };
      };
      if (!res.ok || !data.booking) {
        setStatus('error');
        setMessage(data.error || 'Something went wrong.');
        return;
      }
      setRef(data.booking.ref);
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
        <div className="container-shell pb-24">
          <p className="kicker">Reserve</p>
          <h1 className="h-display mt-4 text-4xl md:text-5xl">Book the full day experience</h1>
          <p className="mt-4 max-w-xl text-navy/65">
            AED {SITE.experience.price} per person. Choose your date and check-in time, then share
            your details.
          </p>

          {status === 'done' ? (
            <div className="mt-12 border border-navy/15 bg-white p-10">
              <p className="kicker">Booking received</p>
              <h2 className="h-display mt-3 text-3xl">Reference {ref}</h2>
              <p className="mt-4 max-w-lg text-navy/65">
                Your reservation is held. The team will confirm your exact meeting pin and complete
                payment with you. A confirmation has been sent to {form.email}.
              </p>
              <Link href="/" className="btn-outline-dark mt-8">
                Back to home
              </Link>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-12 grid gap-12 md:grid-cols-[1.4fr_1fr]">
              <div className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className={label}>Date</label>
                    <select
                      className={field}
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                        setSlotId('');
                      }}
                      required
                    >
                      <option value="">Select a date</option>
                      {dates.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={label}>Check-in time</label>
                    <select
                      className={field}
                      value={slotId}
                      onChange={(e) => setSlotId(e.target.value)}
                      required
                      disabled={!date}
                    >
                      <option value="">Select a time</option>
                      {times.map((s) => (
                        <option key={s.id} value={s.id} disabled={s.remaining <= 0}>
                          {s.time} {s.remaining <= 0 ? '(sold out)' : `(${s.remaining} left)`}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className={label}>Adults</label>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      className={field}
                      value={adults}
                      onChange={(e) => setAdults(Number(e.target.value))}
                      required
                    />
                  </div>
                  <div>
                    <label className={label}>Children</label>
                    <input
                      type="number"
                      min={0}
                      max={10}
                      className={field}
                      value={children}
                      onChange={(e) => setChildren(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div>
                  <label className={label}>Full name</label>
                  <input
                    className={field}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className={label}>Email</label>
                    <input
                      type="email"
                      className={field}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className={label}>Phone</label>
                    <input
                      className={field}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className={label}>Requests (optional)</label>
                  <textarea
                    className={field}
                    rows={3}
                    value={form.requests}
                    onChange={(e) => setForm({ ...form, requests: e.target.value })}
                  />
                </div>
              </div>

              <aside className="h-fit border border-navy/15 bg-white p-8">
                <p className="kicker">Summary</p>
                <h2 className="h-display mt-3 text-2xl">Full day experience</h2>
                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-navy/55">Per person</dt>
                    <dd>AED {SITE.experience.price}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-navy/55">Guests</dt>
                    <dd>{adults + children}</dd>
                  </div>
                  <div className="flex justify-between border-t border-navy/10 pt-3 text-base font-semibold">
                    <dt>Total</dt>
                    <dd>AED {total}</dd>
                  </div>
                </dl>
                <button type="submit" disabled={status === 'sending'} className="btn-ocean mt-8 w-full">
                  {status === 'sending' ? 'Reserving…' : 'Reserve now'}
                </button>
                {message && <p className="mt-4 text-sm text-gold-dark">{message}</p>}
                <p className="mt-4 text-xs leading-relaxed text-navy/45">
                  Free cancellation up to 24h before start (GST).
                </p>
              </aside>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
