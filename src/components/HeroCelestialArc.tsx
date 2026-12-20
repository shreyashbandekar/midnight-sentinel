import { useEffect, useState } from 'react';

interface Point {
  x: number;
  y: number;
}

interface PrimaryStar {
  id: string;
  cx: number;
  cy: number;
  outerR: number;
  innerR: number;
  pairClass: string;
  fill: string;
  haloColor: string;
}

interface SecondaryStar {
  id: string;
  type: 'sparkle' | 'five' | 'gold-dot' | 'blue-dot';
  cx: number;
  cy: number;
  size: number;
  opacity: number;
  delay: string;
  duration: string;
  hideOnMobile?: boolean;
}

/** Exact point along cubic Bézier M 55 196 C 300 42, 900 42, 1145 196 */
function cubicBezierPoint(t: number): Point {
  const p0 = { x: 55, y: 196 };
  const p1 = { x: 300, y: 42 };
  const p2 = { x: 900, y: 42 };
  const p3 = { x: 1145, y: 196 };
  const inv = 1 - t;
  const inv2 = inv * inv;
  const inv3 = inv2 * inv;
  const t2 = t * t;
  const t3 = t2 * t;
  return {
    x: inv3 * p0.x + 3 * inv2 * t * p1.x + 3 * inv * t2 * p2.x + t3 * p3.x,
    y: inv3 * p0.y + 3 * inv2 * t * p1.y + 3 * inv * t2 * p2.y + t3 * p3.y,
  };
}

/** Symmetrical five-pointed star SVG polygon points (top apex straight up). */
function fivePointStarPoints(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number
): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`);
  }
  return pts.join(' ');
}

/** Delicate four-pointed sparkle SVG path centered at (cx, cy). */
function fourPointSparklePath(cx: number, cy: number, r: number): string {
  const inner = r * 0.24;
  return [
    `M ${cx} ${cy - r}`,
    `Q ${cx + inner} ${cy - inner} ${cx + r} ${cy}`,
    `Q ${cx + inner} ${cy + inner} ${cx} ${cy + r}`,
    `Q ${cx - inner} ${cy + inner} ${cx - r} ${cy}`,
    `Q ${cx - inner} ${cy - inner} ${cx} ${cy - r}`,
    'Z',
  ].join(' ');
}

/** Builds a closed SVG path for an ellipse centered at (0,0) so animateMotion follows true elliptical geometry. */
function ellipsePath(rx: number, ry: number, reverse = false): string {
  const sweep = reverse ? 0 : 1;
  return `M ${-rx} 0 A ${rx} ${ry} 0 1 ${sweep} ${rx} 0 A ${rx} ${ry} 0 1 ${sweep} ${-rx} 0 Z`;
}

// 7 clearly recognisable five-pointed stars sitting directly on the curved celestial arch
const PRIMARY_STARS: PrimaryStar[] = [
  { id: 'star-1', ...cubicBezierPoint(0.03), outerR: 12.8, innerR: 5.3, pairClass: 'obs-pair-1', fill: '#D6B776', haloColor: '#B99355' },
  { id: 'star-2', ...cubicBezierPoint(0.18), outerR: 14.8, innerR: 6.1, pairClass: 'obs-pair-2', fill: '#E3C88B', haloColor: '#D6B776' },
  { id: 'star-3', ...cubicBezierPoint(0.34), outerR: 16.6, innerR: 6.9, pairClass: 'obs-pair-3', fill: '#F0DCA8', haloColor: '#D6B776' },
  { id: 'star-4', ...cubicBezierPoint(0.5), outerR: 21.5, innerR: 8.9, pairClass: 'obs-center', fill: '#F0DCA8', haloColor: '#FFF4D6' },
  { id: 'star-5', ...cubicBezierPoint(0.66), outerR: 16.6, innerR: 6.9, pairClass: 'obs-pair-3', fill: '#F0DCA8', haloColor: '#D6B776' },
  { id: 'star-6', ...cubicBezierPoint(0.82), outerR: 14.8, innerR: 6.1, pairClass: 'obs-pair-2', fill: '#E3C88B', haloColor: '#D6B776' },
  { id: 'star-7', ...cubicBezierPoint(0.97), outerR: 12.8, innerR: 5.3, pairClass: 'obs-pair-1', fill: '#D6B776', haloColor: '#B99355' },
].map((s) => ({
  id: s.id,
  cx: s.x,
  cy: s.y,
  outerR: s.outerR,
  innerR: s.innerR,
  pairClass: s.pairClass,
  fill: s.fill,
  haloColor: s.haloColor,
}));

// 16 varied secondary floating celestial elements (above & below arc, never forming straight rows)
const SECONDARY_STARS: SecondaryStar[] = [
  { id: 'sec-1', type: 'sparkle', cx: 118, cy: 48, size: 8.5, opacity: 0.62, delay: '0.2s', duration: '4.6s' },
  { id: 'sec-2', type: 'gold-dot', cx: 212, cy: 196, size: 2.6, opacity: 0.55, delay: '1.4s', duration: '5.1s', hideOnMobile: true },
  { id: 'sec-3', type: 'five', cx: 298, cy: 46, size: 7.8, opacity: 0.52, delay: '2.1s', duration: '4.9s' },
  { id: 'sec-4', type: 'blue-dot', cx: 184, cy: 128, size: 2.25, opacity: 0.44, delay: '0.9s', duration: '5.8s', hideOnMobile: true },
  { id: 'sec-5', type: 'sparkle', cx: 368, cy: 158, size: 7.2, opacity: 0.48, delay: '1.7s', duration: '5.3s' },
  { id: 'sec-6', type: 'blue-dot', cx: 454, cy: 36, size: 2.4, opacity: 0.42, delay: '2.6s', duration: '6.0s', hideOnMobile: true },
  { id: 'sec-7', type: 'five', cx: 512, cy: 146, size: 6.8, opacity: 0.45, delay: '0.5s', duration: '4.7s', hideOnMobile: true },
  { id: 'sec-8', type: 'gold-dot', cx: 556, cy: 26, size: 2.25, opacity: 0.58, delay: '1.9s', duration: '4.4s' },
  { id: 'sec-9', type: 'gold-dot', cx: 646, cy: 30, size: 2.1, opacity: 0.5, delay: '0.8s', duration: '5.5s', hideOnMobile: true },
  { id: 'sec-10', type: 'sparkle', cx: 702, cy: 152, size: 7.6, opacity: 0.5, delay: '2.3s', duration: '4.8s' },
  { id: 'sec-11', type: 'blue-dot', cx: 816, cy: 42, size: 2.55, opacity: 0.46, delay: '1.1s', duration: '5.9s', hideOnMobile: true },
  { id: 'sec-12', type: 'five', cx: 904, cy: 44, size: 8.1, opacity: 0.54, delay: '0.3s', duration: '5.0s' },
  { id: 'sec-13', type: 'gold-dot', cx: 868, cy: 192, size: 2.7, opacity: 0.52, delay: '2.5s', duration: '4.6s', hideOnMobile: true },
  { id: 'sec-14', type: 'sparkle', cx: 1084, cy: 52, size: 8.4, opacity: 0.6, delay: '1.3s', duration: '5.2s' },
  { id: 'sec-15', type: 'blue-dot', cx: 980, cy: 146, size: 2.25, opacity: 0.4, delay: '0.6s', duration: '5.7s', hideOnMobile: true },
  { id: 'sec-16', type: 'five', cx: 1126, cy: 118, size: 7.2, opacity: 0.48, delay: '1.8s', duration: '4.9s' },
];

export function HeroCelestialArc() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <div
      className="relative z-10 w-[96%] sm:w-[92%] lg:w-[90%] max-w-[1380px] mx-auto pt-2 sm:pt-4 pb-1 pointer-events-none select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 220"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block overflow-visible"
      >
        <defs>
          {/* Soft champagne-gold gradient along the connecting celestial curve */}
          <linearGradient id="obsArcLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B99355" stopOpacity="0.28" />
            <stop offset="20%" stopColor="#D6B776" stopOpacity="0.56" />
            <stop offset="50%" stopColor="#F0DCA8" stopOpacity="0.64" />
            <stop offset="80%" stopColor="#D6B776" stopOpacity="0.56" />
            <stop offset="100%" stopColor="#B99355" stopOpacity="0.28" />
          </linearGradient>

          {/* Radial glow gradients for soft champagne-gold star halos (no hard edges, no orange) */}
          <radialGradient id="obsHaloGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF4D6" stopOpacity="0.92" />
            <stop offset="32%" stopColor="#F0DCA8" stopOpacity="0.54" />
            <stop offset="68%" stopColor="#D6B776" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#D6B776" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="obsHaloOuter" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F0DCA8" stopOpacity="0.82" />
            <stop offset="38%" stopColor="#D6B776" stopOpacity="0.44" />
            <stop offset="72%" stopColor="#B99355" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#B99355" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="obsParticleGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF4D6" stopOpacity="1" />
            <stop offset="45%" stopColor="#F0DCA8" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#D6B776" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* LAYER 3: Secondary Floating Star Field (varied sizes, shapes & depths) */}
        <g className="obs-starfield">
          {SECONDARY_STARS.map((star) => {
            const visibilityClass = star.hideOnMobile ? 'hidden sm:inline' : '';
            const style = {
              animationDelay: star.delay,
              animationDuration: star.duration,
              opacity: star.opacity,
            };

            if (star.type === 'sparkle') {
              return (
                <path
                  key={star.id}
                  d={fourPointSparklePath(star.cx, star.cy, star.size)}
                  fill="#F0DCA8"
                  className={`obs-secondary-star ${visibilityClass}`}
                  style={style}
                />
              );
            }

            if (star.type === 'five') {
              return (
                <polygon
                  key={star.id}
                  points={fivePointStarPoints(star.cx, star.cy, star.size, star.size * 0.42)}
                  fill="#D6B776"
                  className={`obs-secondary-star ${visibilityClass}`}
                  style={style}
                />
              );
            }

            if (star.type === 'blue-dot') {
              return (
                <circle
                  key={star.id}
                  cx={star.cx}
                  cy={star.cy}
                  r={star.size}
                  fill="#C4DCFF"
                  className={`obs-secondary-star ${visibilityClass}`}
                  style={style}
                />
              );
            }

            return (
              <circle
                key={star.id}
                cx={star.cx}
                cy={star.cy}
                r={star.size}
                fill="#FFF4D6"
                className={`obs-secondary-star ${visibilityClass}`}
                style={style}
              />
            );
          })}
        </g>

        {/* LAYER 4: Delicate Elliptical Orbital Ring Groups (3 independent groups) */}
        {/* 4A. Left Orbital Group (upper-left, rotated -28deg, 26s cycle) */}
        <g transform="translate(178, 86) rotate(-28)">
          <g className="obs-orbit-ring-slow">
            <ellipse
              cx="0"
              cy="0"
              rx="46"
              ry="19"
              fill="none"
              stroke="#D6B776"
              strokeOpacity="0.22"
              strokeWidth="0.9"
            />
            <ellipse
              cx="0"
              cy="0"
              rx="31"
              ry="12.5"
              fill="none"
              stroke="#F0DCA8"
              strokeOpacity="0.14"
              strokeWidth="0.8"
              strokeDasharray="18 14"
            />
          </g>
          {/* Central celestial anchor star */}
          <path d={fourPointSparklePath(0, 0, 5.4)} fill="#F0DCA8" opacity="0.72" />
          <circle cx="0" cy="0" r="1.4" fill="#FFF4D6" />
          {/* Independent orbiting pale-gold particle */}
          <circle
            cx={reducedMotion ? 46 : 0}
            cy={0}
            r="5.6"
            fill="url(#obsParticleGlow)"
            opacity="0.9"
          >
            {!reducedMotion && (
              <animateMotion
                dur="26s"
                repeatCount="indefinite"
                path={ellipsePath(46, 19, false)}
              />
            )}
          </circle>
        </g>

        {/* 4B. Centre-Right Orbital Group (below arc slope, rotated 24deg, 22s reverse cycle; desktop/tablet) */}
        <g className="hidden sm:inline" transform="translate(768, 168) rotate(24)">
          <g className="obs-orbit-ring-medium">
            <ellipse
              cx="0"
              cy="0"
              rx="34"
              ry="14"
              fill="none"
              stroke="#D6B776"
              strokeOpacity="0.2"
              strokeWidth="0.85"
            />
            <path
              d="M -22 -5 A 24 10 0 0 1 20 6"
              fill="none"
              stroke="#F0DCA8"
              strokeOpacity="0.16"
              strokeWidth="0.8"
              strokeLinecap="round"
            />
          </g>
          <polygon
            points={fivePointStarPoints(0, 0, 4.6, 1.95)}
            fill="#D6B776"
            opacity="0.7"
          />
          <circle
            cx={reducedMotion ? -34 : 0}
            cy={0}
            r="2.85"
            fill="#F0DCA8"
            opacity="0.82"
          >
            {!reducedMotion && (
              <animateMotion
                dur="22s"
                repeatCount="indefinite"
                path={ellipsePath(34, 14, true)}
              />
            )}
          </circle>
        </g>

        {/* 4C. Right Orbital Group (upper-right, rotated 32deg, 34s cycle) */}
        <g transform="translate(1022, 84) rotate(32)">
          <g className="obs-orbit-ring-large">
            <ellipse
              cx="0"
              cy="0"
              rx="54"
              ry="22"
              fill="none"
              stroke="#D6B776"
              strokeOpacity="0.2"
              strokeWidth="0.9"
            />
            <ellipse
              cx="0"
              cy="0"
              rx="38"
              ry="15"
              fill="none"
              stroke="#B99355"
              strokeOpacity="0.15"
              strokeWidth="0.8"
              strokeDasharray="24 18"
            />
          </g>
          <path d={fourPointSparklePath(0, 0, 5.8)} fill="#F0DCA8" opacity="0.74" />
          <circle cx="0" cy="0" r="1.4" fill="#FFF4D6" />
          <circle
            cx={reducedMotion ? 54 : 0}
            cy={0}
            r="5.8"
            fill="url(#obsParticleGlow)"
            opacity="0.9"
          >
            {!reducedMotion && (
              <animateMotion
                dur="34s"
                repeatCount="indefinite"
                path={ellipsePath(54, 22, true)}
              />
            )}
          </circle>
        </g>

        {/* LAYER 5: Main Curved Constellation Arch (shallow celestial inverted U) */}
        <path
          d="M 55 196 C 300 42, 900 42, 1145 196"
          fill="none"
          stroke="url(#obsArcLineGrad)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />

        {/* Seven Prominent Five-Pointed Primary Stars directly on the curved path */}
        {PRIMARY_STARS.map((star) => {
          const isCenter = star.id === 'star-4';
          const haloRadius = isCenter ? 32 : 24;
          return (
            <g key={star.id}>
              {/* Diffused layered outer halo (initial ~10px -> peak ~20px soft glow, no hard circle edge) */}
              <circle
                className={`obs-star-halo ${star.pairClass}`}
                cx={star.cx}
                cy={star.cy}
                r={haloRadius}
                fill={isCenter ? 'url(#obsHaloGold)' : 'url(#obsHaloOuter)'}
              />
              {/* Soft star-shaped inner glow bloom (no feGaussianBlur filter pass) */}
              <polygon
                className={`obs-star-halo ${star.pairClass}`}
                points={fivePointStarPoints(
                  star.cx,
                  star.cy,
                  star.outerR * 1.38,
                  star.innerR * 1.38
                )}
                fill={star.haloColor}
              />
              {/* Crisp primary five-pointed star body */}
              <g className={`obs-star-core ${star.pairClass}`}>
                <polygon
                  points={fivePointStarPoints(star.cx, star.cy, star.outerR, star.innerR)}
                  fill={star.fill}
                  stroke="#B99355"
                  strokeWidth="0.45"
                  strokeLinejoin="round"
                />
                {/* Inner soft pale white-gold illumination */}
                <polygon
                  points={fivePointStarPoints(
                    star.cx,
                    star.cy,
                    star.outerR * 0.56,
                    star.innerR * 0.56
                  )}
                  fill="#FFF4D6"
                  opacity="0.9"
                />
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
