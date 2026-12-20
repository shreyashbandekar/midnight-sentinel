import { memo, useRef, type MouseEvent, type TouchEvent } from 'react';
import { Briefcase, Presentation } from 'lucide-react';
import { FORAGE_SIMULATIONS, INTERNSHIPS } from '../data/portfolio';

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function isTouchDevice(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: coarse)').matches
  );
}

export const ExperienceSection = memo(function ExperienceSection() {
  const touchTimers = useRef<Map<HTMLElement, number>>(new Map());

  const updateSpotlightVars = (card: HTMLElement, clientX: number, clientY: number) => {
    const rect = card.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    card.style.setProperty('--ex', `${px.toFixed(1)}px`);
    card.style.setProperty('--ey', `${py.toFixed(1)}px`);
    return { px, py, rect };
  };

  // Restrained ±3.5 degrees tilt with 4px elevation on pointer devices only
  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion() || isTouchDevice()) return;
    const card = event.currentTarget;
    const { px, py, rect } = updateSpotlightVars(card, event.clientX, event.clientY);
    const x = px / rect.width - 0.5;
    const y = py / rect.height - 0.5;
    card.style.transform = `perspective(1000px) translateY(-4px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
  };

  const handleMouseLeave = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.transform = '';
  };

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const existing = touchTimers.current.get(card);
    if (existing) window.clearTimeout(existing);
    const touch = event.touches[0];
    if (touch) updateSpotlightVars(card, touch.clientX, touch.clientY);
    card.classList.add('is-touched');
  };

  const handleTouchMove = (event: TouchEvent<HTMLElement>) => {
    if (prefersReducedMotion()) return;
    const touch = event.touches[0];
    if (touch) updateSpotlightVars(event.currentTarget, touch.clientX, touch.clientY);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const timer = window.setTimeout(() => {
      card.classList.remove('is-touched');
      touchTimers.current.delete(card);
    }, 320);
    touchTimers.current.set(card, timer);
  };

  return (
    <section id="experience" className="max-w-6xl mx-auto px-page-margin py-section">
      <div className="flex flex-col gap-3 mb-12 max-w-2xl">
        <span className="font-label text-label-sm uppercase tracking-widest text-champagne-gold">
          Timeline &amp; Practice
        </span>
        <h2 className="font-headline text-headline-lg text-warm-ivory">
          Internships &amp; Practical Experience
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Column 1: Internships */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <h3 className="experience-section-header font-headline text-headline-sm text-champagne-gold flex items-center gap-2">
            <span className="exp-heading-icon w-9 h-9 rounded-md bg-surface-container-high border-2 border-champagne-gold/35 flex items-center justify-center shrink-0">
              <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
            </span>
            <span>Internships</span>
          </h3>
          <div className="relative pl-6 border-l-2 border-champagne-gold/45 flex flex-col gap-6">
            {INTERNSHIPS.map((item) => (
              <div key={item.organization} className="relative">
                <span
                  className="absolute -left-[31px] top-7 w-3 h-3 rounded-full bg-champagne-gold border-2 border-surface pointer-events-none z-20"
                  aria-hidden="true"
                />
                <article
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                  onTouchCancel={handleTouchEnd}
                  className="experience-card relative p-card-pad rounded-lg border-2 border-champagne-gold/25"
                >
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="exp-card-icon w-8 h-8 rounded-md bg-surface-container-low border-2 border-champagne-gold/30 flex items-center justify-center text-champagne-gold shrink-0">
                          <Briefcase className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <h4 className="font-title text-title-lg text-warm-ivory">{item.organization}</h4>
                      </div>
                      {item.period && (
                        <span className="font-label text-label-sm text-champagne-gold tabular-nums">
                          {item.period}
                        </span>
                      )}
                    </div>
                    <p
                      className={`font-body text-body-md mt-2 ${
                        item.bullets.length > 0 ? 'text-pale-gold' : 'text-cool-light-grey'
                      }`}
                    >
                      {item.role}
                    </p>
                    {item.bullets.length > 0 && (
                      <ul className="mt-4 flex flex-col gap-2 font-body text-label-md text-cool-light-grey">
                        {item.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-champagne-gold mt-2 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Column 2: Virtual Job Simulations — Forage */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <h3 className="experience-section-header font-headline text-headline-sm text-soft-violet flex items-center gap-2">
            <span className="exp-heading-icon w-9 h-9 rounded-md bg-surface-container-high border border-soft-violet/35 flex items-center justify-center shrink-0">
              <Presentation className="w-4 h-4 shrink-0" aria-hidden="true" />
            </span>
            <span>Virtual Job Simulations — Forage</span>
          </h3>
          <div className="relative pl-6 border-l-2 border-soft-violet/45 flex flex-col gap-5">
            {FORAGE_SIMULATIONS.map((item) => (
              <div key={item.organization} className="relative">
                <span
                  className="absolute -left-[31px] top-7 w-3 h-3 rounded-full bg-soft-violet border-2 border-surface pointer-events-none z-20"
                  aria-hidden="true"
                />
                <article
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                  onTouchCancel={handleTouchEnd}
                  className="experience-card relative p-card-pad rounded-lg border border-soft-violet/25"
                >
                  <div className="relative z-10">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="exp-card-icon w-8 h-8 rounded-md bg-surface-container-low border border-soft-violet/30 flex items-center justify-center text-soft-purple shrink-0">
                          <Presentation className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <h4 className="font-title text-title-lg text-warm-ivory">{item.organization}</h4>
                      </div>
                      {item.period && (
                        <span className="font-label text-label-sm text-pale-gold tabular-nums">
                          {item.period}
                        </span>
                      )}
                    </div>
                    <ul className="mt-3 flex flex-col gap-1.5 font-body text-label-md text-cool-light-grey">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-soft-violet mt-2 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});
