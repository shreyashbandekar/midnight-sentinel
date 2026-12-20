import { useEffect, useRef } from 'react';

/**
 * Slim 2px fixed champagne-gold scroll progress bar.
 * Updates transform directly inside requestAnimationFrame to avoid re-renders while scrolling.
 */
export function ScrollProgressBar() {
  const fillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    let maxScroll = 0;

    const measure = () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    };

    const updateProgress = () => {
      rafId = 0;
      const el = fillRef.current;
      if (!el) return;
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      el.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    const handleResize = () => {
      measure();
      scheduleUpdate();
    };

    const mainEl = document.querySelector('main');
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && mainEl
        ? new ResizeObserver(handleResize)
        : null;
    if (resizeObserver && mainEl) {
      resizeObserver.observe(mainEl);
    }

    measure();
    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <div
        ref={fillRef}
        className="h-full w-full origin-left bg-gradient-to-r from-antique-gold via-champagne-gold to-pale-gold shadow-[0_0_8px_rgba(214,183,118,0.5)]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
