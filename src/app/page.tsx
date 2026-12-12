import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Faq from '@/components/Faq';
import { SITE, INCLUSIONS, JOURNEY } from '@/lib/site';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        {/* HERO — full-screen, text bottom-left */}
        <section className="relative flex min-h-screen items-end">
          <Image src="/assets/dubai-coast.webp" alt="Coastal boat journey along the Dubai skyline at golden hour" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
          <div className="container-shell relative pb-20 pt-40 text-white md:pb-28">
            <p className="kicker !text-white/70">JBR · Dubai · Arabian Gulf</p>
            <h1 className="h-display mt-4 max-w-3xl text-4xl md:text-6xl">Your Exclusive Escape on the Sea</h1>
            <p className="mt-5 max-w-xl text-white/85">A memorable escape along Dubai&apos;s coastline, combining the beauty of the Arabian Gulf with an exceptional beachfront experience.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <div>
                <p className="text-[11px] uppercase tracking-widest2 text-white/60">Full Day Experience</p>
                <p className="text-2xl font-semibold">AED 500 <span className="text-sm font-normal text-white/70">/ person</span></p>
              </div>
              <Link href="/checkout" className="btn-ocean">Book Your Experience</Link>
              <a href={`https://wa.me/${SITE.whatsapp}`} className="btn-outline-light">WhatsApp Us</a>
            </div>
          </div>
        </section>

        {/* INTRO */}
        <section id="experience" className="section-pad">
          <div className="container-shell grid items-center gap-12 md:grid-cols-2">
            <div className="relative aspect-[4/3]">
              <Image src="/assets/camp-sunset.webp" alt="Solari beach camp at sunset, JBR Dubai" fill className="object-cover" />
            </div>
            <div>
              <p className="kicker">The Full Day Experience</p>
              <h2 className="h-display mt-3 text-3xl md:text-4xl">One day. Sea, shore and an evening you&apos;ll keep.</h2>
              <p className="mt-5 text-navy/60">Arrive at JBR to your beach bed and umbrella. Cruise the coastline as the skyline opens up, return to the camp as daylight softens, gather for a buffet dinner — and stay as drummers, dancers and fire performers close the evening under the lights.</p>
              <Link href="/checkout" className="btn-outline-dark mt-8">Reserve — AED 500</Link>
            </div>
          </div>
        </section>

        {/* INCLUSIONS — editorial rows, no cards */}
        <section className="section-pad bg-mist">
          <div className="container-shell grid gap-12 md:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="kicker">What&apos;s included</p>
              <h2 className="h-display mt-3 text-3xl md:text-4xl">Everything in one price</h2>
              <p className="mt-4 text-navy/60">AED 500 per person, confirmed instantly online.</p>
            </div>
            <ul className="divide-y divide-navy/10 border-y border-navy/10">
              {INCLUSIONS.map(item => (
                <li key={item} className="flex items-center gap-4 py-4">
                  <span className="text-ocean">✓</span><span>{item}</span>
                </li>
              ))}
              <li className="flex items-center gap-4 py-4 text-navy/50">
                <span>—</span><span>Alcohol not included — available on-site, paid separately</span>
              </li>
            </ul>
          </div>
        </section>

        {/* JOURNEY */}
        <section className="section-pad">
          <div className="container-shell">
            <p className="kicker">The journey</p>
            <h2 className="h-display mt-3 mb-14 text-3xl md:text-4xl">From the first sea breeze to the last light</h2>
            <div className="space-y-16">
              {JOURNEY.map((s, i) => (
                <div key={s.n} className={`grid items-center gap-10 md:grid-cols-2 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
                  <div className="relative aspect-[16/10]">
                    <Image src={s.img} alt={s.title} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
                  </div>
                  <div className={i % 2 ? 'md:pr-10' : 'md:pl-10'}>
                    <p className="text-sm font-semibold text-ocean">{s.n}</p>
                    <h3 className="h-display mt-2 text-2xl">{s.title}</h3>
                    <p className="mt-4 text-navy/60">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LOCATION */}
        <section className="section-pad bg-navy text-white">
          <div className="container-shell grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="kicker !text-white/50">Location</p>
              <h2 className="h-display mt-3 text-3xl">Right here, on JBR</h2>
              <p className="mt-5 text-white/70">{SITE.addressNote} Your exact meeting pin is shared with your booking confirmation.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`} target="_blank" className="btn-ocean">Get Directions</a>
                <a href={`tel:${SITE.phone}`} className="btn-outline-light">{SITE.phoneDisplay}</a>
              </div>
            </div>
            <iframe title="Solari Sea Safari location — JBR Dubai" src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`} className="h-[340px] w-full grayscale-[30%]" loading="lazy" />
          </div>
        </section>

        {/* PHOTOGRAPHY — few, large images */}
        <section className="section-pad">
          <div className="container-shell space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { src: '/assets/solari-evening.webp', alt: 'Solari camp glowing after dark at JBR' },
                { src: '/assets/solari-drummer.webp', alt: 'Live drummer performing at the Solari beach camp' },
                { src: '/assets/solari-fire-show.webp', alt: 'Fire performer at Solari Sea Safari evening show' },
              ].map(p => (
                <div key={p.src} className="relative aspect-[3/4]">
                  <Image src={p.src} alt={p.alt} fill className="object-cover" sizes="(max-width:768px) 100vw, 33vw" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section-pad bg-mist">
          <div className="container-shell grid gap-12 md:grid-cols-[1fr_1.6fr]">
            <div>
              <p className="kicker">Good to know</p>
              <h2 className="h-display mt-3 text-3xl md:text-4xl">Questions, answered</h2>
            </div>
            <Faq />
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative flex min-h-[70vh] items-center justify-center text-center text-white">
          <Image src="/assets/solari-evening.webp" alt="Solari Sea Safari at night" fill className="object-cover" />
          <div className="absolute inset-0 bg-navy/60" />
          <div className="container-shell relative">
            <h2 className="h-display text-4xl md:text-6xl">Your Sea Escape Awaits.</h2>
            <p className="mt-4 text-white/80">Full Day Experience · AED 500 per person · Instant confirmation</p>
            <Link href="/checkout" className="btn-ocean mt-10">Book Now</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}