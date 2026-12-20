/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SkillsSection } from './components/SkillsSection';
import { StarfieldBackdrop } from './components/StarfieldBackdrop';
import type { ProjectItem } from './data/portfolio';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const navLockUntilRef = useRef<number>(0);

  const handleSelectSection = useCallback((id: string) => {
    setActiveSection(id);
    // Briefly pause scroll-spy override during smooth anchor jump to prevent flicker
    navLockUntilRef.current = performance.now() + 700;
  }, []);

  const handleOpenResume = useCallback(() => {
    setResumeOpen(true);
  }, []);

  const handleCloseResume = useCallback(() => {
    setResumeOpen(false);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  // Scroll-spy active navigation with cached section offsets (no forced layouts during scroll)
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main section[id]')
    );
    if (sections.length === 0) return;

    let rafId = 0;
    let maxScroll = 0;
    let sectionTops: Array<{ id: string; top: number }> = [];

    const measureOffsets = () => {
      const scrollY = window.scrollY;
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      sectionTops = sections.map((sec) => ({
        id: sec.id,
        top: sec.getBoundingClientRect().top + scrollY,
      }));
    };

    const computeActive = () => {
      rafId = 0;
      if (performance.now() < navLockUntilRef.current) return;

      const scrollY = window.scrollY;

      if (scrollY < 48) {
        setActiveSection((prev) => (prev === 'home' ? prev : 'home'));
        return;
      }

      if (scrollY >= maxScroll - 28) {
        const lastId = sectionTops[sectionTops.length - 1].id;
        setActiveSection((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      const probeY = scrollY + Math.min(window.innerHeight * 0.32, 260);
      let current = sectionTops[0].id;
      for (let i = 0; i < sectionTops.length; i++) {
        if (sectionTops[i].top <= probeY) {
          current = sectionTops[i].id;
        } else {
          break;
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const scheduleSpy = () => {
      if (!rafId) rafId = window.requestAnimationFrame(computeActive);
    };

    const handleResize = () => {
      measureOffsets();
      scheduleSpy();
    };

    // Keep cached offsets in sync if dynamic content (e.g. project filter tabs) changes page height
    const mainEl = document.querySelector('main');
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && mainEl
        ? new ResizeObserver(() => {
            measureOffsets();
            scheduleSpy();
          })
        : null;
    if (resizeObserver && mainEl) {
      resizeObserver.observe(mainEl);
    }

    measureOffsets();
    computeActive();
    window.addEventListener('scroll', scheduleSpy, { passive: true });
    window.addEventListener('scrollend', computeActive, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('scroll', scheduleSpy);
      window.removeEventListener('scrollend', computeActive);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="min-h-screen cyber-grid-bg relative">
      <ScrollProgressBar />
      <StarfieldBackdrop />

      <div className="relative z-10">
        <Navbar
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
          onOpenResume={handleOpenResume}
        />

        <main>
          <HeroSection onOpenResume={handleOpenResume} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ExperienceSection />
          <CertificationsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseProject}
      />
      <ResumeModal open={resumeOpen} onClose={handleCloseResume} />
    </div>
  );
}
