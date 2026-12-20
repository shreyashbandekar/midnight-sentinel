import { memo, useRef, type MouseEvent, type TouchEvent } from 'react';
import {
  Activity,
  Network,
  Scale,
  Shield,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  type SkillAccent,
  type SkillCategory,
} from '../data/portfolio';

const ACCENT_STYLES: Record<SkillAccent, { cardBorder: string; washGradient: string; iconWrap: string }> = {
  'electric-blue': {
    cardBorder: 'border-electric-blue/35',
    washGradient: 'radial-gradient(circle at 75% 25%, rgba(77, 141, 255, 0.24) 0%, rgba(149, 101, 237, 0.14) 38%, transparent 72%)',
    iconWrap: 'border-electric-blue/40 text-electric-blue',
  },
  'soft-violet': {
    cardBorder: 'border-soft-violet/35',
    washGradient: 'radial-gradient(circle at 75% 25%, rgba(149, 101, 237, 0.24) 0%, rgba(214, 183, 118, 0.12) 38%, transparent 72%)',
    iconWrap: 'border-soft-violet/40 text-soft-purple',
  },
  'cyan-accent': {
    cardBorder: 'border-cyan-accent/35',
    washGradient: 'radial-gradient(circle at 75% 25%, rgba(57, 198, 212, 0.22) 0%, rgba(77, 141, 255, 0.12) 38%, transparent 72%)',
    iconWrap: 'border-cyan-accent/40 text-cyan-accent',
  },
  'champagne-gold': {
    cardBorder: 'border-2 border-champagne-gold/35 gold-border-card',
    washGradient: 'radial-gradient(circle at 75% 25%, rgba(214, 183, 118, 0.24) 0%, rgba(77, 141, 255, 0.12) 38%, transparent 72%)',
    iconWrap: 'border-2 border-champagne-gold/40 text-champagne-gold',
  },
  'emerald-status': {
    cardBorder: 'border-emerald-status/35',
    washGradient: 'radial-gradient(circle at 75% 25%, rgba(54, 201, 148, 0.2) 0%, rgba(77, 141, 255, 0.12) 38%, transparent 72%)',
    iconWrap: 'border-emerald-status/40 text-emerald-status',
  },
  'pale-gold': {
    cardBorder: 'border-2 border-champagne-gold/35 gold-border-card',
    washGradient: 'radial-gradient(circle at 75% 25%, rgba(214, 183, 118, 0.24) 0%, rgba(77, 141, 255, 0.12) 38%, transparent 72%)',
    iconWrap: 'border-2 border-champagne-gold/40 text-pale-gold',
  },
};

function renderSkillIcon(name: SkillCategory['iconName']) {
  const iconClass = 'w-5 h-5';
  switch (name) {
    case 'ShieldCheck':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'Activity':
      return <Activity className={iconClass} aria-hidden="true" />;
    case 'Network':
      return <Network className={iconClass} aria-hidden="true" />;
    case 'Scale':
      return <Scale className={iconClass} aria-hidden="true" />;
    case 'Terminal':
      return <Terminal className={iconClass} aria-hidden="true" />;
    case 'Shield':
      return <Shield className={iconClass} aria-hidden="true" />;
  }
}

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

export const SkillsSection = memo(function SkillsSection() {
  const touchTimers = useRef<Map<HTMLElement, number>>(new Map());

  const updateSpotlightVars = (card: HTMLElement, clientX: number, clientY: number) => {
    const rect = card.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    card.style.setProperty('--px', `${px.toFixed(1)}px`);
    card.style.setProperty('--py', `${py.toFixed(1)}px`);
    return { px, py, rect };
  };

  // Up to ±6 degrees tilt with 6px lift — identical to Featured Projects cards
  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion() || isTouchDevice()) return;
    const card = event.currentTarget;
    const { px, py, rect } = updateSpotlightVars(card, event.clientX, event.clientY);
    const x = px / rect.width - 0.5;
    const y = py / rect.height - 0.5;

    card.style.transform = `perspective(1000px) translateY(-6px) rotateX(${(-y * 12).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg)`;
  };

  const handleMouseLeave = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.transform = '';
  };

  // Touch-only devices: no tilt math, subtle glow + soft lift feedback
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
    <section
      id="skills"
      className="w-full skills-section-surface border-y-2 border-champagne-gold/20 py-section"
    >
      <div className="max-w-6xl mx-auto px-page-margin">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-sm uppercase tracking-widest text-champagne-gold">
            Core Capabilities
          </span>
          <h2 className="font-headline text-headline-lg text-warm-ivory">Technical Skills</h2>
          <p className="font-body text-body-lg text-cool-light-grey text-pretty">
            Technical areas and tools developed through practical projects, labs, virtual
            simulations and continuous cybersecurity learning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {SKILL_CATEGORIES.map((category) => {
            const styles = ACCENT_STYLES[category.accent];
            return (
              <article
                key={category.id}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={handleTouchEnd}
                className={`project-card h-full p-card-pad rounded-lg border ${styles.cardBorder} flex flex-col gap-4`}
              >
                <div
                  className="absolute inset-0 overflow-hidden rounded-[inherit] pointer-events-none"
                  aria-hidden="true"
                >
                  <div
                    className="project-wash absolute -top-24 -right-24 w-64 h-64 rounded-full"
                    style={{ background: styles.washGradient }}
                  />
                </div>
                <header className="relative z-10 flex items-center gap-3">
                  <div
                    className={`skill-icon w-10 h-10 rounded-md bg-skills-bg border ${styles.iconWrap} flex items-center justify-center shrink-0`}
                  >
                    {renderSkillIcon(category.iconName)}
                  </div>
                  <h3 className="font-title text-title-lg text-warm-ivory">{category.title}</h3>
                </header>
                <ul className="relative z-10 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="skill-tag px-3 py-1.5 rounded-full border border-muted-blue-grey/25 font-label text-label-sm"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
});
