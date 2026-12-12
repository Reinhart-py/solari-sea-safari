import Link from 'next/link';
import { SITE } from '@/lib/site';

// Full-screen video hero. The video autoplays muted and loops; the poster
// image shows instantly while the video loads (and if it cannot play).
export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-end overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/dubai-coast.webp"
      >
        <source src="/assets/hero-journey-16x9-v12.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-navy/20" />

      <div className="container-shell relative pb-20 pt-40 text-white md:pb-28">
        <p className="kicker !text-white/70">JBR · Dubai · Arabian Gulf</p>
        <h1 className="h-display mt-5 max-w-3xl text-5xl md:text-7xl">
          Dubai by sea.
          <br />
          Solari after sunset.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/80">
          A coastal boat journey. A beachside camp. One evening you&apos;ll take home with you.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5">
          <div>
            <p className="text-[11px] uppercase tracking-widest2 text-white/55">Full day experience</p>
            <p className="font-display text-3xl font-medium">
              AED {SITE.experience.price}{' '}
              <span className="text-sm font-sans font-normal text-white/60">/ person</span>
            </p>
          </div>
          <Link href="/checkout" className="btn-ocean">
            Reserve your experience
          </Link>
          <a href={`https://wa.me/${SITE.whatsapp}`} className="btn-outline-light">
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
