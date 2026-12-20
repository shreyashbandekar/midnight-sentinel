import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Download, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  FORAGE_SIMULATIONS,
  INTERNSHIPS,
  LANGUAGES,
  PRACTICAL_LEARNING,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolio';
import { downloadResumePdf } from '../utils/generateResumePdf';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  const handleDownload = () => {
    downloadResumePdf();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return createPortal(
    <div
      id="print-resume-root"
      className="modal-backdrop fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-midnight-navy/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel w-full max-w-4xl max-h-[92vh] flex flex-col rounded-xl bg-surface-container border-2 border-champagne-gold/35 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Action Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-surface-container-low border-b border-outline/60">
          <div>
            <h2
              id="resume-modal-title"
              className="font-headline text-label-lg text-warm-ivory"
            >
              {PROFILE.resumeFileName}
            </h2>
            <p className="font-label text-label-sm text-muted-blue-grey">
              ATS-friendly resume preview generated directly from portfolio data
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="btn-3d inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-high border border-muted-blue-grey/30 hover:border-champagne-gold/60 font-label text-label-sm text-warm-ivory cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="btn-3d btn-gold inline-flex items-center gap-2 px-4 py-2 rounded-full font-label text-label-sm text-midnight-navy border-2 border-pale-gold/50 cursor-pointer whitespace-nowrap"
            >
              {downloaded ? (
                <>
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>PDF Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Download PDF</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="w-9 h-9 rounded-full bg-surface-container-high border border-muted-blue-grey/25 flex items-center justify-center text-cool-light-grey hover:text-warm-ivory hover:border-champagne-gold/60 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Sheet */}
        <div className="overflow-y-auto p-4 sm:p-8 bg-midnight-navy/50">
          <div className="print-resume-sheet max-w-3xl mx-auto rounded-lg bg-[#F8FAFC] text-[#0F172A] p-6 sm:p-10 shadow-xl flex flex-col gap-5">
            {/* Header */}
            <header className="border-b-2 border-[#B99355]/60 pb-4">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1020] tracking-tight">
                {PROFILE.name}
              </h3>
              <p className="font-label text-sm font-semibold text-[#8A6B32] mt-1">
                {PROFILE.roleHeadline} · {PROFILE.roleDomain}
              </p>
              <p className="font-body text-xs text-[#334155] mt-2">
                {PROFILE.locationFull} · {PROFILE.phone} · {PROFILE.email}
              </p>
              <p className="font-body text-xs text-[#1D4ED8] mt-1">
                {PROFILE.linkedinLabel} · {PROFILE.githubLabel}
              </p>
            </header>

            {/* Summary */}
            <section className="flex flex-col gap-1.5">
              <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-[#151E32] border-b border-slate-200 pb-1">
                Professional Summary
              </h4>
              <p className="font-body text-xs leading-relaxed text-[#334155]">
                {PROFILE.heroSummary}
              </p>
            </section>

            {/* Education */}
            <section className="flex flex-col gap-2">
              <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-[#151E32] border-b border-slate-200 pb-1">
                Education
              </h4>
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="flex flex-col sm:flex-row sm:justify-between gap-0.5 text-xs">
                  <div>
                    <p className="font-semibold text-[#0B1020]">{edu.degree}</p>
                    <p className="text-[#475569]">{edu.institution}</p>
                  </div>
                  <p className="font-medium text-[#334155] tabular-nums sm:text-right">
                    {edu.year} · {edu.score}
                    {edu.badge ? ` (${edu.badge})` : ''}
                  </p>
                </div>
              ))}
            </section>

            {/* Skills */}
            <section className="flex flex-col gap-1.5">
              <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-[#151E32] border-b border-slate-200 pb-1">
                Technical Skills
              </h4>
              <div className="flex flex-col gap-1 text-xs text-[#334155]">
                {SKILL_CATEGORIES.map((cat) => (
                  <p key={cat.id}>
                    <span className="font-semibold text-[#0B1020]">{cat.title}: </span>
                    {cat.skills.join(', ')}
                  </p>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section className="flex flex-col gap-2.5">
              <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-[#151E32] border-b border-slate-200 pb-1">
                Featured Defensive Security Projects
              </h4>
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="flex flex-col gap-0.5 text-xs">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-[#0B1020]">
                      {proj.title} — <span className="font-medium text-[#475569]">{proj.subtitle}</span>
                    </p>
                    <span className="text-[11px] text-[#64748B]">{proj.status}</span>
                  </div>
                  <p className="text-[#334155] leading-relaxed">{proj.description}</p>
                  <p className="text-[11px] text-[#64748B]">{proj.stack}</p>
                </div>
              ))}
            </section>

            {/* Experience */}
            <section className="flex flex-col gap-2.5">
              <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-[#151E32] border-b border-slate-200 pb-1">
                Internships &amp; Virtual Job Simulations
              </h4>
              {[...INTERNSHIPS, ...FORAGE_SIMULATIONS].map((item) => (
                <div key={item.organization} className="flex flex-col gap-1 text-xs">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-[#0B1020]">
                      {item.organization} — {item.role}
                    </p>
                    {item.period && (
                      <span className="text-[11px] text-[#64748B] tabular-nums">{item.period}</span>
                    )}
                  </div>
                  {item.bullets.length > 0 && (
                    <ul className="list-disc pl-4 flex flex-col gap-0.5 text-[#334155]">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </section>

            {/* Certifications & Practical Learning */}
            <section className="flex flex-col gap-1.5">
              <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-[#151E32] border-b border-slate-200 pb-1">
                Certifications &amp; Practical Learning
              </h4>
              <ul className="list-disc pl-4 flex flex-col gap-0.5 text-xs text-[#334155]">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.title}>
                    <span className="font-medium text-[#0B1020]">{cert.title}</span> — {cert.issuer} ({cert.status})
                  </li>
                ))}
                <li>
                  <span className="font-medium text-[#0B1020]">{PRACTICAL_LEARNING.title}</span> — {PRACTICAL_LEARNING.badge}
                </li>
              </ul>
            </section>

            {/* Languages */}
            <section className="flex flex-col gap-1">
              <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-[#151E32] border-b border-slate-200 pb-1">
                Languages
              </h4>
              <p className="text-xs text-[#334155]">{LANGUAGES.join(' · ')}</p>
            </section>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
