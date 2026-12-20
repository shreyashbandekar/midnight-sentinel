import { memo } from 'react';
import {
  Award,
  BadgeCheck,
  BookOpen,
  Clock,
  Flag,
  Layers,
  Network,
  Terminal,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  PRACTICAL_LEARNING,
  type CertificationItem,
} from '../data/portfolio';

function renderCertIcon(name: CertificationItem['iconName']) {
  const iconClass = 'w-5 h-5';
  switch (name) {
    case 'Award':
      return <Award className={iconClass} aria-hidden="true" />;
    case 'BadgeCheck':
      return <BadgeCheck className={iconClass} aria-hidden="true" />;
    case 'Terminal':
      return <Terminal className={iconClass} aria-hidden="true" />;
    case 'Network':
      return <Network className={iconClass} aria-hidden="true" />;
    case 'BookOpen':
      return <BookOpen className={iconClass} aria-hidden="true" />;
    case 'Layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'Clock':
      return <Clock className={iconClass} aria-hidden="true" />;
  }
}

export const CertificationsSection = memo(function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="max-w-6xl mx-auto px-page-margin py-section"
    >
      <div className="flex flex-col gap-3 mb-12 max-w-2xl">
        <span className="font-label text-label-sm uppercase tracking-widest text-champagne-gold">
          Credentials &amp; Milestones
        </span>
        <h2 className="font-headline text-headline-lg text-warm-ivory">
          Certifications &amp; Professional Training
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {CERTIFICATIONS.map((cert) => {
          const isPreparing = cert.status === 'Currently Preparing';
          return (
            <article
              key={cert.title}
              className={`cert-card h-full p-card-pad rounded-lg flex flex-col justify-between gap-4 ${
                isPreparing
                  ? 'border-2 border-champagne-gold/40 lg:col-span-2'
                  : 'border border-emerald-status/30'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`cert-icon w-10 h-10 rounded-md bg-surface-container-high border-2 flex items-center justify-center text-champagne-gold shrink-0 ${
                    isPreparing ? 'border-champagne-gold/40' : 'border-champagne-gold/35'
                  }`}
                >
                  {renderCertIcon(cert.iconName)}
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap ${
                    isPreparing
                      ? 'bg-champagne-gold/15 border-2 border-champagne-gold/45 text-pale-gold'
                      : 'bg-emerald-status/15 border border-emerald-status/35 text-emerald-status'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      isPreparing ? 'bg-champagne-gold' : 'bg-emerald-status'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{cert.status}</span>
                </span>
              </div>
              <div>
                <h3 className="font-title text-title-lg text-warm-ivory">{cert.title}</h3>
                <p
                  className={`font-label text-label-sm mt-2 tabular-nums ${
                    isPreparing ? 'text-cool-light-grey' : 'text-muted-blue-grey'
                  }`}
                >
                  {cert.issuer}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Separate Practical Learning Subsection */}
      <div className="mt-12 pt-8 border-t-2 border-champagne-gold/20">
        <div className="flex flex-col gap-2 mb-6">
          <span className="font-label text-label-sm uppercase tracking-widest text-electric-blue">
            Hands-on Lab Practice
          </span>
          <h3 className="font-headline text-headline-sm text-warm-ivory">Practical Learning</h3>
        </div>
        <article className="cert-card p-card-pad rounded-lg border border-electric-blue/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="cert-icon w-11 h-11 rounded-md bg-surface-container-high border border-electric-blue/35 flex items-center justify-center text-electric-blue shrink-0">
              <Flag className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h4 className="font-title text-title-lg text-warm-ivory">
                {PRACTICAL_LEARNING.title}
              </h4>
              <p className="font-body text-body-md text-cool-light-grey mt-1">
                {PRACTICAL_LEARNING.subtitle}
              </p>
            </div>
          </div>
          <span className="px-4 py-1.5 rounded-full bg-electric-blue/15 border border-electric-blue/35 font-label text-label-sm text-soft-white whitespace-nowrap tabular-nums w-fit">
            {PRACTICAL_LEARNING.badge}
          </span>
        </article>
      </div>
    </section>
  );
});
