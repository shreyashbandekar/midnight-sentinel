import { memo, useRef, useState, type MouseEvent, type TouchEvent } from 'react';
import {
  ArrowRight,
  Code2,
  Lock,
  MailWarning,
  Network,
  Radar,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import { PROJECTS, type ProjectItem, type ProjectStatus } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

type FilterOption = 'All' | ProjectStatus;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Completed', 'Work in Progress', 'Built'];

const PROJECT_ACCENT_STYLES: Record<
  ProjectItem['accent'],
  {
    cardBorder: string;
    washGradient: string;
    iconWrap: string;
    subtitleColor: string;
  }
> = {
  'electric-blue': {
    cardBorder: 'border-electric-blue/35',
    washGradient: 'radial-gradient(circle at 75% 25%, rgba(77, 141, 255, 0.24) 0%, rgba(149, 101, 237, 0.14) 38%, transparent 72%)',
    iconWrap: 'border-electric-blue/45 text-electric-blue',
    subtitleColor: 'text-cyan-accent',
  },
  'champagne-gold': {
    cardBorder: 'border-2 border-champagne-gold/35 gold-border-card',
    washGradient: 'radial-gradient(circle at 75% 25%, rgba(214, 183, 118, 0.24) 0%, rgba(77, 141, 255, 0.12) 38%, transparent 72%)',
    iconWrap: 'border-2 border-champagne-gold/45 text-champagne-gold',
    subtitleColor: 'text-champagne-gold',
  },
  'cyan-accent': {
    cardBorder: 'border-cyan-accent/35',
    washGradient: 'radial-gradient(circle at 75% 25%, rgba(57, 198, 212, 0.22) 0%, rgba(77, 141, 255, 0.12) 38%, transparent 72%)',
    iconWrap: 'border-cyan-accent/45 text-cyan-accent',
    subtitleColor: 'text-cyan-accent',
  },
  'emerald-status': {
    cardBorder: 'border-emerald-status/35',
    washGradient: 'radial-gradient(circle at 75% 25%, rgba(54, 201, 148, 0.2) 0%, rgba(77, 141, 255, 0.12) 38%, transparent 72%)',
    iconWrap: 'border-emerald-status/45 text-emerald-status',
    subtitleColor: 'text-emerald-status',
  },
  'rose-pink': {
    cardBorder: 'border-rose-pink/35',
    washGradient: 'radial-gradient(circle at 75% 25%, rgba(212, 107, 183, 0.22) 0%, rgba(149, 101, 237, 0.14) 38%, transparent 72%)',
    iconWrap: 'border-rose-pink/45 text-rose-pink',
    subtitleColor: 'text-pale-gold',
  },
  'soft-violet': {
    cardBorder: 'border-soft-violet/35',
    washGradient: 'radial-gradient(circle at 75% 25%, rgba(149, 101, 237, 0.24) 0%, rgba(214, 183, 118, 0.12) 38%, transparent 72%)',
    iconWrap: 'border-soft-violet/45 text-soft-purple',
    subtitleColor: 'text-soft-purple',
  },
};

function getStatusBadgeClass(status: ProjectStatus, id: string): string {
  if (status === 'Work in Progress') {
    return 'bg-atmo-blue-deep/85 border-electric-blue/50 text-cool-light-grey';
  }
  if (status === 'Built') {
    return 'bg-rose-pink/15 border-rose-pink/35 text-soft-white';
  }
  if (id === 'python-firewall') {
    return 'bg-deep-charcoal/85 border-emerald-status/45 text-emerald-status';
  }
  return 'bg-emerald-status/15 border-emerald-status/35 text-emerald-status';
}

export function renderProjectIcon(name: ProjectItem['iconName'], className = 'w-6 h-6') {
  switch (name) {
    case 'Network':
      return <Network className={className} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'Radar':
      return <Radar className={className} aria-hidden="true" />;
    case 'Lock':
      return <Lock className={className} aria-hidden="true" />;
    case 'MailWarning':
      return <MailWarning className={className} aria-hidden="true" />;
    case 'Wifi':
      return <Wifi className={className} aria-hidden="true" />;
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

export const ProjectsSection = memo(function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const touchTimers = useRef<Map<HTMLElement, number>>(new Map());

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.status === activeFilter);

  const updateSpotlightVars = (card: HTMLElement, clientX: number, clientY: number) => {
    const rect = card.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    card.style.setProperty('--px', `${px.toFixed(1)}px`);
    card.style.setProperty('--py', `${py.toFixed(1)}px`);
    return { px, py, rect };
  };

  // Up to ±6 degrees tilt (x/y ∈ [-0.5, 0.5] × 12 = ±6°) with 6px lift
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
      id="projects"
      className="w-full projects-section-surface border-b-2 border-champagne-gold/20 py-section"
    >
      <div className="max-w-6xl mx-auto px-page-margin">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-widest text-champagne-gold">
              Defensive Engineering
            </span>
            <h2 className="font-headline text-headline-lg text-warm-ivory">Featured Projects</h2>
            <p className="font-body text-body-lg text-cool-light-grey text-pretty">
              Practical cybersecurity projects focused on defensive security, endpoint auditing,
              network monitoring, phishing analysis and security operations.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter projects by status"
            className="inline-flex flex-nowrap items-center gap-0.5 sm:gap-1 p-1 rounded-full bg-surface-container-low/90 border border-outline/60 w-fit max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`px-2 sm:px-3.5 py-1.5 rounded-full font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold ${
                    isActive
                      ? 'bg-projects-card text-pale-gold shadow-sm'
                      : 'text-muted-blue-grey hover:text-warm-ivory'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredProjects.map((project) => {
            const styles = PROJECT_ACCENT_STYLES[project.accent];
            return (
              <article
                key={project.id}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={handleTouchEnd}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                aria-label={`View details for ${project.title}`}
                className={`project-card h-full rounded-lg border ${styles.cardBorder} p-card-pad flex flex-col justify-between gap-5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold`}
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

                <div className="relative z-10 flex flex-col gap-4">
                  <header className="flex items-start justify-between gap-3">
                    <div
                      className={`project-icon w-12 h-12 rounded-md bg-projects-bg border ${styles.iconWrap} flex items-center justify-center shadow-lg shrink-0`}
                    >
                      {renderProjectIcon(project.iconName)}
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full border font-label text-label-sm whitespace-nowrap ${getStatusBadgeClass(
                        project.status,
                        project.id
                      )}`}
                    >
                      {project.status}
                    </span>
                  </header>

                  <div>
                    <h3 className="project-title font-title text-title-lg text-warm-ivory">
                      {project.title}
                    </h3>
                    <p className={`font-label text-label-sm mt-0.5 ${styles.subtitleColor}`}>
                      {project.subtitle}
                    </p>
                    <p className="font-body text-body-md text-cool-light-grey mt-2">
                      {project.description}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-1.5 text-label-sm font-label text-cool-light-grey">
                    {project.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="project-chip px-2.5 py-1 rounded-sm border"
                      >
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>

                <footer className="relative z-10 pt-4 border-t border-muted-blue-grey/20 flex flex-col gap-3">
                  <p className="font-label text-label-sm text-muted-blue-grey">{project.stack}</p>
                  <div className="flex items-center justify-between gap-2.5">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 font-label text-label-sm text-pale-gold hover:text-warm-highlight transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold rounded"
                      >
                        <Code2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>View on GitHub</span>
                      </a>
                    ) : (
                      <span className="font-label text-label-sm text-pale-gold whitespace-nowrap">
                        Built · Private Repo
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProject(project);
                      }}
                      className="btn-details inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-label-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pale-gold focus-visible:ring-offset-2 focus-visible:ring-offset-projects-card"
                    >
                      <span>View Details</span>
                      <ArrowRight className="details-arrow w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
});
