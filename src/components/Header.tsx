'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SITE } from '@/lib/site';

const links = [
  { href: '/#experience', label: 'The experience' },
  { href: '/#gallery', label: 'Gallery' },
  { href: '/#journey', label: 'Our story' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${
        solid || open ? 'bg-navy/95 backdrop-blur' : 'bg-gradient-to-b from-navy/70 to-transparent'
      }`}
    >
      <div className="container-shell flex h-16 items-center justify-between md:h-20">
        <Link href="/" className="leading-none" onClick={() => setOpen(false)}>
          <span className="block font-display text-xl font-medium tracking-[0.35em]">SOLARI</span>
          <span className="mt-1 block text-[10px] uppercase tracking-widest2 text-white/55">
            Sea Safari · JBR, Dubai
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-sm text-white/75 transition-colors hover:text-white"
            >
              {l.label}
            </Link>
          ))}
          <Link href="/checkout" className="btn-ocean">
            Reserve
          </Link>
        </nav>

        <button
          className="flex h-10 w-10 items-center justify-center md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className="relative block h-[1px] w-6 bg-white before:absolute before:-top-2 before:left-0 before:h-[1px] before:w-6 before:bg-white after:absolute after:top-2 after:left-0 after:h-[1px] after:w-6 after:bg-white" />
        </button>
      </div>

      {open && (
        <nav className="container-shell flex flex-col gap-1 border-t border-white/10 pb-6 pt-2 md:hidden">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-3 text-sm text-white/80"
            >
              {l.label}
            </Link>
          ))}
          <Link href="/checkout" onClick={() => setOpen(false)} className="btn-ocean mt-3">
            Reserve · AED {SITE.experience.price}
          </Link>
        </nav>
      )}
    </header>
  );
}
