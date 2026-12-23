import { memo } from 'react';
import { ArrowRight, ArrowUpRight, Code2, Download, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { HeroCelestialArc } from './HeroCelestialArc';
import { handleMagneticPointerMove, resetMagneticPointer } from '../utils/magneticCta';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection = memo(function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* Subtle blue atmospheric moonlight gently framing the far hero edges */}
      <div
        className="moonlight-hero-canopy absolute -top-24 inset-x-0 bottom-0 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="atmo-cloud-left absolute -top-24 -left-44 w-[520px] h-[440px] rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="atmo-cloud-right absolute -top-12 -right-44 w-[540px] h-[460px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Full-Width Celestial Constellation Arch & Orbital Star Field (below navbar, above name) */}
      <HeroCelestialArc />

      <div className="max-w-6xl mx-auto px-page-margin pt-2 pb-section lg:pt-4 lg:pb-section relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container/90 border-2 border-champagne-gold/35">
              <span className="w-2 h-2 rounded-full bg-emerald-status shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm text-pale-gold">
                {PROFILE.availability}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container/75 border border-muted-blue-grey/25 font-label text-label-sm text-cool-light-grey">
              <MapPin className="w-3.5 h-3.5 text-champagne-gold shrink-0" aria-hidden="true" />
              <span>{PROFILE.locationFull}</span>
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="hero-name-title font-display text-display-lg-mobile md:text-display-lg text-warm-ivory text-balance">
              {PROFILE.name}
            </h1>
            <p className="font-headline text-label-lg sm:text-headline-sm uppercase tracking-wider text-cool-light-grey">
              {PROFILE.roleHeadline}{' '}
              <span className="text-champagne-gold px-1.5" aria-hidden="true">
                |
              </span>{' '}
              {PROFILE.roleDomain}
            </p>
          </div>

          <p className="font-body text-body-lg text-cool-light-grey max-w-2xl text-pretty">
            {PROFILE.heroSummary}
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              onPointerEnter={handleMagneticPointerMove}
              onPointerMove={handleMagneticPointerMove}
              onPointerLeave={resetMagneticPointer}
              onPointerCancel={resetMagneticPointer}
              onBlur={resetMagneticPointer}
              className="cta-obs cta-obs--gold cta-obs--magnetic cta-obs--explore inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-label text-label-lg whitespace-nowrap"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="cta-icon-forward w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="cta-obs cta-obs--navy-gold cta-obs--sweep cta-obs--resume inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-label text-label-lg cursor-pointer whitespace-nowrap"
            >
              <Download className="cta-icon-download w-4 h-4 text-champagne-gold shrink-0" aria-hidden="true" />
              <span>Download Resume</span>
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-obs cta-obs--navy-blue cta-obs--trace inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full font-label text-label-md whitespace-nowrap"
            >
              <Code2 className="cta-icon-github-trace w-4 h-4 text-champagne-gold shrink-0" aria-hidden="true" />
              <span>View GitHub Profile</span>
              <ArrowUpRight className="cta-icon-forward-diag w-4 h-4 text-muted-blue-grey shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Visual: Abstract SB Monogram & Defensive Architecture */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-md aspect-square rounded-xl bg-surface-container-low/92 lg:bg-surface-container-low/75 lg:backdrop-blur-md border-2 border-champagne-gold/25 p-8 flex items-center justify-center shadow-2xl overflow-hidden">
            {/* Subtle Ambient Glows (radial-gradient avoids expensive blur-3xl raster passes) */}
            <div
              className="absolute -top-20 -right-20 w-72 h-72 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(49, 84, 122, 0.34) 0%, rgba(49, 84, 122, 0) 70%)',
              }}
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(214, 183, 118, 0.16) 0%, rgba(214, 183, 118, 0) 70%)',
              }}
              aria-hidden="true"
            />

            {/* Geometric Orbital Rings SVG */}
            <svg viewBox="0 0 320 320" className="w-full h-full max-w-[290px]" aria-hidden="true">
              <defs>
                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D6B776" stopOpacity="0.72" />
                  <stop offset="50%" stopColor="#4D8DFF" stopOpacity="0.50" />
                  <stop offset="100%" stopColor="#B99355" stopOpacity="0.65" />
                </linearGradient>
              </defs>
              <circle
                cx="160"
                cy="160"
                r="134"
                fill="none"
                stroke="rgba(214,183,118,0.16)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <circle cx="160" cy="160" r="106" fill="none" stroke="url(#ringGrad)" strokeWidth="1.5" />
              <circle
                cx="160"
                cy="160"
                r="76"
                fill="rgba(21,30,50,0.88)"
                stroke="rgba(214,183,118,0.42)"
                strokeWidth="1.2"
              />
              <line x1="160" y1="16" x2="160" y2="54" stroke="rgba(214,183,118,0.55)" strokeWidth="1.2" />
              <line x1="160" y1="266" x2="160" y2="304" stroke="rgba(77,141,255,0.50)" strokeWidth="1.2" />
              <line x1="16" y1="160" x2="54" y2="160" stroke="rgba(149,101,237,0.45)" strokeWidth="1.2" />
              <line x1="266" y1="160" x2="304" y2="160" stroke="rgba(57,198,212,0.45)" strokeWidth="1.2" />
            </svg>

            {/* Center SB Monogram */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="font-display text-display-lg text-warm-ivory tracking-tight">
                {PROFILE.initials}
              </span>
              <span className="font-label text-label-sm uppercase tracking-widest text-champagne-gold mt-1">
                Blue-Team
              </span>
            </div>

            {/* Floating Technical Labels */}
            <div className="hero-float absolute top-6 left-5 px-3 py-1.5 rounded-full bg-surface-container-high/90 border border-electric-blue/35 shadow-lg">
              <span className="font-label text-label-sm text-soft-white">Log &amp; Alert Triage</span>
            </div>
            <div className="hero-float-delayed absolute bottom-7 right-5 px-3 py-1.5 rounded-full bg-surface-container-high/90 border-2 border-champagne-gold/35 shadow-lg">
              <span className="font-label text-label-sm text-pale-gold">Endpoint Auditing</span>
            </div>
            <div className="hero-float absolute bottom-16 left-4 px-3 py-1.5 rounded-full bg-surface-container-high/90 border border-cyan-accent/35 shadow-lg">
              <span className="font-label text-label-sm text-cool-light-grey">Network Discovery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Champagne Divider */}
      <div className="max-w-6xl mx-auto px-page-margin">
        <div
          className="h-px w-full bg-gradient-to-r from-transparent via-champagne-gold/35 to-transparent"
          aria-hidden="true"
        />
      </div>
    </section>
  );
});
