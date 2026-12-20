import { memo } from 'react';
import { GraduationCap } from 'lucide-react';
import { ABOUT_PARAGRAPHS, EDUCATION, LANGUAGES } from '../data/portfolio';

export const AboutSection = memo(function AboutSection() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-page-margin py-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Bio & Languages */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <span className="font-label text-label-sm uppercase tracking-widest text-champagne-gold">
            Background &amp; Focus
          </span>
          <h2 className="font-headline text-headline-lg text-warm-ivory">About Me</h2>

          <div className="flex flex-col gap-4 font-body text-body-md text-cool-light-grey max-w-prose text-pretty">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Languages */}
          <div className="pt-3 flex flex-col gap-3">
            <span className="font-label text-label-sm uppercase tracking-widest text-champagne-gold">
              Languages
            </span>
            <ul className="flex flex-wrap gap-2.5">
              {LANGUAGES.map((lang) => (
                <li
                  key={lang}
                  className="px-4 py-1.5 rounded-full bg-surface-container/92 border-2 border-champagne-gold/28 hover:border-champagne-gold/70 hover:bg-surface-container-high hover:text-soft-white shadow-[inset_0_1px_0_rgba(244,241,234,0.05)] transition-all font-label text-label-md text-warm-ivory"
                >
                  {lang}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Education Card with Progressive Champagne Gold Vertical Timeline */}
        <div className="lg:col-span-5">
          <article className="p-card-pad rounded-lg bg-surface-container/95 lg:bg-surface-container/85 lg:backdrop-blur-md border-2 border-champagne-gold/30 shadow-2xl relative overflow-hidden">
            <div
              className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-champagne-gold via-pale-gold to-antique-gold"
              aria-hidden="true"
            />
            <header className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-md bg-surface-container-high border-2 border-champagne-gold/40 flex items-center justify-center text-champagne-gold shrink-0">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <span className="font-label text-label-sm uppercase tracking-widest text-champagne-gold">
                  Education
                </span>
                <h3 className="font-title text-title-lg text-warm-ivory">Academic Foundation</h3>
              </div>
            </header>

            <div className="relative pl-6 border-l-2 border-champagne-gold/50 flex flex-col gap-4">
              {EDUCATION.map((item) => (
                <div key={item.degree} className="relative">
                  <span
                    className={`absolute -left-[31px] top-4 w-3 h-3 rounded-full ${item.dotOpacityClass} border-2 border-surface-container shadow-sm pointer-events-none z-20`}
                    aria-hidden="true"
                  />
                  <div className="relative p-3.5 rounded-md bg-surface-container-low/90 border-2 border-champagne-gold/20 hover:border-champagne-gold/48 hover:bg-surface-container-high/85 shadow-[inset_0_1px_0_rgba(244,241,234,0.04)] transition-all flex flex-col gap-1.5">
                    <h4 className="font-headline text-label-lg text-soft-white text-balance">
                      {item.degree}
                    </h4>
                    <p className="font-body text-body-md text-cool-light-grey">{item.institution}</p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high border border-muted-blue-grey/25 font-label text-label-sm text-pale-gold tabular-nums">
                        {item.year}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high border-2 border-champagne-gold/35 font-label text-label-sm text-warm-ivory tabular-nums">
                        {item.score}
                      </span>
                      {item.badge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-status/15 border border-emerald-status/35 font-label text-label-sm text-emerald-status">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
});
