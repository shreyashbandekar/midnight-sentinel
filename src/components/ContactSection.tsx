import { memo, useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { handleMagneticPointerMove, resetMagneticPointer } from '../utils/magneticCta';

export const ContactSection = memo(function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts — silently ignore
    }
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-page-margin py-section">
      <div className="rounded-xl bg-surface-container-low/96 lg:bg-surface-container-low/90 lg:backdrop-blur-md border-2 border-champagne-gold/25 p-8 lg:p-12 relative overflow-hidden shadow-2xl">
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(134, 92, 232, 0.2) 0%, rgba(134, 92, 232, 0) 70%)',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(214, 183, 118, 0.14) 0%, rgba(214, 183, 118, 0) 70%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-label-sm uppercase tracking-widest text-champagne-gold">
              Get in Touch
            </span>
            <h2 className="font-headline text-headline-lg text-warm-ivory">Let&apos;s Connect</h2>
            <p className="font-body text-body-md text-cool-light-grey text-pretty">
              I&apos;m interested in connecting with cybersecurity professionals, SOC teams and
              organisations working in security operations and defensive cybersecurity.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="cta-obs cta-obs--gold cta-obs--sweep cta-obs--email inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-label text-label-lg whitespace-nowrap"
              >
                <span className="cta-mail-icon-wrap" aria-hidden="true">
                  <Mail className="cta-icon-mail w-4 h-4 shrink-0" />
                  <span className="cta-mail-flap" />
                </span>
                <span>Email Me</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={handleMagneticPointerMove}
                onPointerMove={handleMagneticPointerMove}
                onPointerLeave={resetMagneticPointer}
                onPointerCancel={resetMagneticPointer}
                onBlur={resetMagneticPointer}
                className="cta-obs cta-obs--navy-gold cta-obs--magnetic cta-obs--contact-github inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-label text-label-lg whitespace-nowrap"
              >
                <Code2 className="cta-icon-github-contact w-4 h-4 text-champagne-gold shrink-0" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="cta-icon-forward-diag w-4 h-4 text-muted-blue-grey shrink-0" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-obs cta-obs--navy-blue cta-obs--linkedin inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-label text-label-lg whitespace-nowrap"
              >
                <span className="cta-linkedin-label">LinkedIn</span>
                <ArrowUpRight className="cta-icon-linkedin w-4 h-4 text-muted-blue-grey shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-3">
            <div className="flex justify-start lg:justify-end">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container/92 lg:bg-surface-container/80 lg:backdrop-blur-sm border-2 border-champagne-gold/25">
                <span
                  className="status-dot-breathe w-2 h-2 rounded-full bg-emerald-status shrink-0"
                  aria-hidden="true"
                />
                <span className="font-label text-[11px] uppercase tracking-[0.14em] text-cool-light-grey leading-none">
                  SYSTEM STATUS: ONLINE
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-3.5 p-card-pad rounded-lg bg-surface-container/94 border-2 border-champagne-gold/28 shadow-[inset_0_1px_0_rgba(244,241,234,0.05),0_12px_28px_-14px_rgba(3,6,14,0.82)]">
              <div className="flex items-center justify-between gap-4">
                <span className="font-label text-label-sm text-muted-blue-grey">Location</span>
                <span className="font-label text-label-md text-warm-ivory text-right">
                  {PROFILE.location}
                </span>
              </div>
              <div className="metallic-divider" aria-hidden="true" />

              <div className="flex items-center justify-between gap-4">
                <span className="font-label text-label-sm text-muted-blue-grey">Phone</span>
                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.phoneHref}
                    className="font-label text-label-md text-pale-gold hover:text-soft-white transition-colors tabular-nums"
                  >
                    {PROFILE.phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="p-1.5 rounded-md text-muted-blue-grey hover:text-pale-gold hover:bg-surface-container-high transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-status" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
              <div className="metallic-divider" aria-hidden="true" />

              <div className="flex items-center justify-between gap-4">
                <span className="font-label text-label-sm text-muted-blue-grey shrink-0">
                  Email
                </span>
                <div className="flex items-center gap-2 min-w-0">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-label text-label-md text-electric-blue hover:text-soft-white transition-colors break-all text-right"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="p-1.5 rounded-md text-muted-blue-grey hover:text-electric-blue hover:bg-surface-container-high transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-status" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
              <div className="metallic-divider" aria-hidden="true" />

              <div className="flex items-center justify-between gap-4">
                <span className="font-label text-label-sm text-muted-blue-grey shrink-0">
                  LinkedIn
                </span>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-md text-electric-blue hover:text-soft-white transition-colors min-w-0 break-all text-right"
                >
                  {PROFILE.linkedinLabel}
                </a>
              </div>
              <div className="metallic-divider" aria-hidden="true" />

              <div className="flex items-center justify-between gap-4">
                <span className="font-label text-label-sm text-muted-blue-grey shrink-0">
                  GitHub
                </span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-md text-electric-blue hover:text-soft-white transition-colors min-w-0 break-all text-right"
                >
                  {PROFILE.githubLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
