'use client';
import { useState } from 'react';

const FAQS = [
  {
    q: 'How long is the experience?',
    a: 'The full day experience runs from your check-in slot into the evening: beach bed and umbrella, the sea safari boat journey, sunset at the camp, buffet dinner and the after-dark show. Your final programme, route and timings are confirmed with your booking.',
  },
  {
    q: 'Where do we meet?',
    a: 'At JBR, Dubai, beside the Sheraton beachfront, with Bluewaters across the water. Your exact meeting pin and check-in instructions are shared when you book.',
  },
  {
    q: 'What is included for AED 500?',
    a: 'Beach bed and umbrella, beach camp access, the sea safari boat journey, buffet dinner, live entertainment (drummers, dancers, fire show) and soft drinks. Alcohol is not included and is paid separately on-site.',
  },
  {
    q: 'How does booking and payment work?',
    a: 'Choose your date and check-in time, enter your details and pay securely online in AED. Full payment confirms your booking, and you receive your reference and confirmation by email.',
  },
  {
    q: 'What is the cancellation policy?',
    a: 'Cancel at least 24 hours before the scheduled start time (Dubai time, GST) for a full refund. Cancellations under 24 hours and no-shows are non-refundable. One complimentary date change is permitted when requested at least 24 hours in advance, subject to availability.',
  },
  {
    q: 'What if the weather is bad?',
    a: 'If Solari cancels due to unsafe weather or sea conditions, you choose a full refund or a complimentary change of date.',
  },
  {
    q: 'Can children join?',
    a: 'Yes, families are welcome. Travelling with children or guests with mobility needs? Share the details when booking so the team can advise on suitability.',
  },
  {
    q: 'What about food and dietary needs?',
    a: 'A buffet dinner is included. Share dietary requirements when booking and confirm the current menu with the team. Soft drinks are included; alcohol is available on-site at extra cost.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {FAQS.map((f, i) => (
        <div key={f.q}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-6 py-5 text-left"
          >
            <span className="text-lg">{f.q}</span>
            <span className="text-xl text-gold">{open === i ? '–' : '+'}</span>
          </button>
          {open === i && <p className="max-w-2xl pb-6 leading-relaxed text-white/60">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}
