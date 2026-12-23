import type { PointerEvent } from 'react';

const MAX_OFFSET_PX = 3.5;

function canUseMagnetic(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Lightweight desktop-only magnetic pointer handlers for CTA buttons.
 * Updates CSS custom properties (--mag-x / --mag-y) without React re-renders
 * or requestAnimationFrame loops; spring-return is handled by CSS transition.
 */
export function handleMagneticPointerMove(event: PointerEvent<HTMLElement>): void {
  if (event.pointerType === 'touch' || !canUseMagnetic()) return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const normX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  const normY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
  const clampedX = Math.max(-1, Math.min(1, normX));
  const clampedY = Math.max(-1, Math.min(1, normY));

  el.style.setProperty('--mag-x', `${(clampedX * MAX_OFFSET_PX).toFixed(2)}px`);
  el.style.setProperty('--mag-y', `${(clampedY * MAX_OFFSET_PX).toFixed(2)}px`);
  el.style.setProperty('--mag-rotate-x', `${(-clampedY * 3).toFixed(2)}deg`);
  el.style.setProperty('--mag-rotate-y', `${(clampedX * 3).toFixed(2)}deg`);
  el.dataset.magneticActive = 'true';
}

export function resetMagneticPointer(event: { currentTarget: HTMLElement }): void {
  const el = event.currentTarget;
  el.style.setProperty('--mag-x', '0px');
  el.style.setProperty('--mag-y', '0px');
  el.style.setProperty('--mag-rotate-x', '0deg');
  el.style.setProperty('--mag-rotate-y', '0deg');
  delete el.dataset.magneticActive;
}
