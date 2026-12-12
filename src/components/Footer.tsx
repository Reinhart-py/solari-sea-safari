import Link from 'next/link';
import { SITE } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-navy text-white/70">
      <div className="container-shell grid gap-10 py-16 md:grid-cols-4">
        <div>
          <p className="text-lg font-semibold tracking-[0.3em] text-white">SOLARI</p>
          <p className="mt-1 text-xs uppercase tracking-[0.2em]">Sea Safari · JBR, Dubai</p>
          <p className="mt-4 text-sm">{SITE.addressNote}</p>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/40">Contact</p>
          <ul className="space-y-2 text-sm">
            <li><a href={`tel:${SITE.phone}`} className="hover:text-white">{SITE.phoneDisplay}</a></li>
            <li><a href={`https://wa.me/${SITE.whatsapp}`} className="hover:text-white">WhatsApp us</a></li>
            <li><a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a></li>
            <li><a href={SITE.instagram} className="hover:text-white">Instagram</a></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/40">Explore</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/#experience" className="hover:text-white">Experience</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact & Support</Link></li>
            <li><Link href="/checkout" className="hover:text-white">Book Now</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/40">Policies</p>
          <ul className="space-y-2 text-sm">
            <li><a href="https://solariseasafari.ae/booking-policy" className="hover:text-white">Cancellation policy</a></li>
            <li><a href="https://solariseasafari.ae/booking-policy" className="hover:text-white">Terms & conditions</a></li>
            <li><a href="https://solariseasafari.ae/booking-policy" className="hover:text-white">Privacy</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Solari Sea Safari, JBR Dubai. Full payment required to confirm. Free cancellation up to 24h before start (GST).
      </div>
    </footer>
  );
}