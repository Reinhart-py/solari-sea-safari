import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Faq from '@/components/Faq';
import Hero from '@/components/Hero';
import { SITE, INCLUSIONS, JOURNEY, GALLERY } from '@/lib/site';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        {/* INTRO */}
        <section id="experience" className="section-pad">
          <div className="container-shell grid items-center gap-14 md:grid-cols-2">
            <div className="relative aspect-[4/5] md:aspect-[4/3]">
              <Image
                src="/assets/camp-sunset.webp"
                alt="Solari beach camp at sunset, JBR Dubai"
                fill
                className="object-cover"
                sizes="(max-width:768px) 100vw, 50vw"
              />
            </div>
            <div>
              <p className="kicker">The full day experience</p>
              <h2 className="h-display mt-4 text-4xl md:text-5xl">
                One day. Sea, shore and an evening you&apos;ll keep.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-navy/65">
                Set off from JBR, take in the coastline, then return to Solari as the light softens.
                Gather for a buffet dinner and stay as drummers, dancers and fire performers close
                the evening under the lights.
              </p>
              <Link href="/checkout" className="btn-outline-dark mt-9">
                Reserve · AED {SITE.experience.price}
              </Link>
            </div>
          </div>
        </section>

        {/* INCLUSIONS */}
        <section className="bg-navy text-white section-pad">
          <div className="container-shell grid gap-14 md:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="kicker">What&apos;s included</p>
              <h2 className="h-display mt-4 text-4xl md:text-5xl">Everything in one price</h2>
              <p className="mt-5 text-white/60">
                AED {SITE.experience.price} per person, confirmed online in minutes.
              </p>
            </div>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {INCLUSIONS.map((item, idx) => (
                <li key={item} className="flex items-center gap-5 py-5">
                  <span className="text-xs text-gold">0{idx + 1}</span>
                  <span className="text-lg">{item}</span>
                </li>
              ))}
              <li className="flex items-center gap-5 py-5 text-white/45">
                <span className="text-xs">—</span>
                <span>Alcohol is not included, and is available on-site paid separately.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* JOURNEY */}
        <section id="journey" className="section-pad">
          <div className="container-shell">
            <p className="kicker">The journey</p>
            <h2 className="h-display mb-16 mt-4 max-w-2xl text-4xl md:text-5xl">
              Four moments to look forward to
            </h2>
            <div className="space-y-20 md:space-y-28">
              {JOURNEY.map((s, i) => (
                <div
                  key={s.n}
                  className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
                    i % 2 ? 'md:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  <div className="relative aspect-[16/11]">
                    <Image
                      src={s.img}
                      alt={s.title}
                      fill
                      className="object-cover"
                      sizes="(max-width:768px) 100vw, 50vw"
                    />
                  </div>
                  <div className={i % 2 ? 'md:pr-6' : 'md:pl-6'}>
                    <p className="font-display text-5xl font-medium text-gold">{s.n}</p>
                    <h3 className="h-display mt-3 text-3xl">{s.title}</h3>
                    <p className="mt-5 text-lg leading-relaxed text-navy/65">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AFTER DARK — video band */}
        <section className="relative flex min-h-[80vh] items-end overflow-hidden text-white">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster="/assets/after-dark-dancers.webp"
          >
            <source src="/assets/after-dark-dancers-loop.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
          <div className="container-shell relative pb-20 md:pb-24">
            <p className="kicker !text-white/70">After dark</p>
            <h2 className="h-display mt-4 max-w-2xl text-4xl md:text-5xl">
              The lights come on and the evening continues
            </h2>
            <p className="mt-5 max-w-xl text-white/75">
              Drummers, dancers and fire performers bring the camp to life once the sun is down.
            </p>
          </div>
        </section>

        {/* GALLERY */}
        <section id="gallery" className="section-pad">
          <div className="container-shell">
            <p className="kicker">Gallery</p>
            <h2 className="h-display mb-12 mt-4 text-4xl md:text-5xl">Evenings at Solari</h2>
            <div className="grid gap-5 md:grid-cols-3">
              {GALLERY.map((p) => (
                <div key={p.src} className="relative aspect-[3/4]">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LOCATION */}
        <section className="bg-mist section-pad">
          <div className="container-shell grid items-center gap-14 md:grid-cols-2">
            <div>
              <p className="kicker">Location</p>
              <h2 className="h-display mt-4 text-4xl md:text-5xl">Right here, on JBR</h2>
              <p className="mt-6 text-lg leading-relaxed text-navy/65">
                {SITE.addressNote} Your exact meeting pin is shared with your booking confirmation.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ocean"
                >
                  Get directions
                </a>
                <a href={`tel:${SITE.phone}`} className="btn-outline-dark">
                  {SITE.phoneDisplay}
                </a>
              </div>
            </div>
            <iframe
              title="Solari Sea Safari location, JBR Dubai"
              src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
              className="h-[360px] w-full grayscale-[30%]"
              loading="lazy"
            />
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-navy text-white section-pad">
          <div className="container-shell grid gap-14 md:grid-cols-[1fr_1.6fr]">
            <div>
              <p className="kicker">Good to know</p>
              <h2 className="h-display mt-4 text-4xl md:text-5xl">Questions, answered</h2>
            </div>
            <Faq />
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative flex min-h-[70vh] items-center justify-center text-center text-white">
          <Image
            src="/assets/solari-evening.webp"
            alt="Solari Sea Safari at night"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-navy/70" />
          <div className="container-shell relative">
            <h2 className="h-display text-5xl md:text-7xl">Your sea escape awaits</h2>
            <p className="mt-5 text-white/75">
              Full day experience · AED {SITE.experience.price} per person · Confirmed online
            </p>
            <Link href="/checkout" className="btn-ocean mt-10">
              Reserve your experience
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
