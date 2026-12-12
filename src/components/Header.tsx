'use client';
import Link from 'next/link';
import { useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/#experience', label: 'Experience' },
  { href: '/contact', label: 'Contact & Support' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy/85 text-white backdrop-blur">
      <div className="container-shell flex h-16 items-center justify-between md:h-20">
        <Link href="/" className="leading-tight" onClick={() => setOpen(false)}>
          <span className="text-lg font-semibold tracking-[0.3em]">SOLARI</span>
          <span className="block text-[10px] uppercase tracking-[0.2em] text-white/60">Sea Safari · JBR, Dubai</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(l => (
            <Link key={l.label} href={l.href} className="text-sm text-white/80 transition-colors hover:text-white">{l.label}</Link>
          ))}
          <Link href="/checkout" className="bg-ocean px-6 py-2.5 text-sm font-semibold transition-colors hover:bg-ocean-dark">Book Now</Link>
        </nav>
        <button className="text-2xl md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">☰</button>
      </div>
      {open && (
        <nav className="container-shell flex flex-col gap-4 border-t border-white/10 py-4 md:hidden">
          {links.map(l => (
            <Link key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <Link href="/checkout" onClick={() => setOpen(false)} className="bg-ocean px-6 py-3 text-center text-sm font-semibold">Book Now — AED 500</Link>
        </nav>
      )}
    </header>
  );
}