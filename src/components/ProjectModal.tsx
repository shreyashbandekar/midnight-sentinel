import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Code2, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { renderProjectIcon } from './ProjectsSection';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-midnight-navy/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel modal-surface-panel relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl border-2 p-6 sm:p-8 flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-antique-gold/60 via-pale-gold to-antique-gold/60"
          aria-hidden="true"
        />

        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-md bg-projects-bg border-2 border-champagne-gold/40 flex items-center justify-center text-champagne-gold shrink-0">
              {renderProjectIcon(project.iconName)}
            </div>
            <div>
              <h3
                id="project-modal-title"
                className="font-headline text-headline-sm sm:text-[26px] text-warm-ivory"
              >
                {project.title}
              </h3>
              <p className="font-label text-label-md text-pale-gold mt-0.5">
                {project.subtitle}
              </p>
              <p className="font-label text-label-sm text-muted-blue-grey mt-1">
                Status: {project.status}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-10 h-10 rounded-full bg-surface-container-high border border-muted-blue-grey/25 flex items-center justify-center text-cool-light-grey hover:text-warm-ivory hover:border-champagne-gold/60 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="font-body text-body-md text-cool-light-grey leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-col gap-3">
          <h4 className="font-label text-label-sm uppercase tracking-widest text-champagne-gold">
            Key Engineering Highlights
          </h4>
          <ul className="flex flex-col gap-2.5">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 font-body text-label-md text-soft-white/90"
              >
                <CheckCircle2
                  className="w-4 h-4 text-emerald-status shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2.5">
          <h4 className="font-label text-label-sm uppercase tracking-widest text-champagne-gold">
            Core Capabilities
          </h4>
          <ul className="flex flex-wrap gap-2.5">
            {project.capabilities.map((cap) => (
              <li
                key={cap}
                className="capability-block px-3.5 py-2 rounded-sm font-label text-label-sm text-warm-ivory"
              >
                {cap}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-5 border-t-2 border-champagne-gold/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-label text-label-sm text-muted-blue-grey">{project.stack}</p>
          <div className="flex items-center gap-3 shrink-0">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d btn-electric inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-label text-label-md text-soft-white whitespace-nowrap"
              >
                <Code2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>View on GitHub</span>
                <ArrowUpRight className="btn-arrow w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            ) : (
              <span className="font-label text-label-sm text-pale-gold">
                Private Repository
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
