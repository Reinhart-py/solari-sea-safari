import Link from 'next/link';
import { SITE } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-navy text-white/65">
      <div className="container-shell grid gap-12 py-16 md:grid-cols-4">
        <div>
          <p className="font-display text-xl font-medium tracking-[0.35em] text-white">SOLARI</p>
          <p className="mt-1 text-[10px] uppercase tracking-widest2">Sea Safari · JBR, Dubai</p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{SITE.addressNote}</p>
        </div>
        <div>
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest2 text-white/40">
            Contact
          </p>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href={`tel:${SITE.phone}`} className="hover:text-white">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${SITE.whatsapp}`} className="hover:text-white">
                WhatsApp us
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li>
              <a href={SITE.instagram} className="hover:text-white">
                Instagram
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest2 text-white/40">
            Explore
          </p>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/#experience" className="hover:text-white">
                The experience
              </Link>
            </li>
            <li>
              <Link href="/#gallery" className="hover:text-white">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/checkout" className="hover:text-white">
                Reserve
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest2 text-white/40">
            Policies
          </p>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href="https://solariseasafari.ae/booking-policy" className="hover:text-white">
                Cancellation policy
              </a>
            </li>
            <li>
              <a href="https://solariseasafari.ae/booking-policy" className="hover:text-white">
                Terms &amp; conditions
              </a>
            </li>
            <li>
              <a href="https://solariseasafari.ae/booking-policy" className="hover:text-white">
                Privacy
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Solari Sea Safari, JBR Dubai. Free cancellation up to 24h before
        start (GST).
      </div>
    </footer>
  );
}
