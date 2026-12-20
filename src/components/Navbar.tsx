import { memo, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onSelectSection: (id: string) => void;
  onOpenResume: () => void;
}

export const Navbar = memo(function Navbar({ activeSection, onSelectSection, onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onSelectSection(id);
  };

  const handleResumeClick = () => {
    setMobileOpen(false);
    onOpenResume();
  };

  return (
    <header className="sticky top-0 z-50 h-20 bg-surface/94 lg:bg-surface/65 lg:backdrop-blur-md border-b-2 border-champagne-gold/20 shadow-lg shadow-surface/50">
      <div className="max-w-6xl mx-auto h-full px-page-margin flex items-center justify-between gap-4">
        {/* Left: SB Monogram + Name */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold rounded-full pr-2 shrink-0"
        >
          <div className="w-10 h-10 rounded-full bg-surface-container-high border-2 border-champagne-gold/45 flex items-center justify-center shadow-md group-hover:border-champagne-gold transition-colors">
            <span className="font-display text-label-lg text-champagne-gold tracking-tight">
              {PROFILE.initials}
            </span>
          </div>
          <span className="font-headline text-label-lg text-warm-ivory tracking-tight whitespace-nowrap">
            {PROFILE.name}
          </span>
        </a>

        {/* Centre: Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleLinkClick(item.id)}
                className={`nav-link px-3 py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'is-active text-warm-ivory'
                    : 'text-cool-light-grey hover:text-warm-ivory'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Resume CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="btn-3d btn-gold hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-label text-label-md text-midnight-navy border-2 border-pale-gold/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="btn-label">Download Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-high border border-muted-blue-grey/30 text-warm-ivory hover:border-champagne-gold/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Tablet / Mobile Slide Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-surface-container-low/98 border-b border-outline/50 px-page-margin py-5 shadow-2xl"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2 max-w-6xl mx-auto">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleLinkClick(item.id)}
                  className={`px-4 py-3 rounded-md font-label text-label-lg transition-colors ${
                    isActive
                      ? 'bg-surface-container-high text-warm-ivory'
                      : 'text-cool-light-grey hover:bg-surface-container-high hover:text-warm-ivory'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={handleResumeClick}
              className="mt-2 btn-3d btn-gold inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-label text-label-lg text-midnight-navy cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
});
