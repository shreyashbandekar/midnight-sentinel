import { memo, type CSSProperties } from 'react';

type StarShape = 'five' | 'sparkle' | 'dot';

interface BackgroundStar {
  id: string;
  shape: StarShape;
  x: number; // percent
  y: number; // percent
  size: number; // px (8–12px primary stars & sparkles, subtle smaller accents)
  minOpacity: number;
  peakOpacity: number;
  fill: string;
  delay: string;
  duration: string;
  drift?: {
    duration: string;
    delay: string;
  };
  hideOnMobile?: boolean;
}

/** Symmetrical five-pointed star points inside a 24x24 viewBox. */
const FIVE_POINT_STAR =
  '12,1.5 15.09,8.26 22.45,9.12 17,14.14 18.47,21.38 12,17.75 5.53,21.38 7,14.14 1.55,9.12 8.91,8.26';

/** Delicate concave four-point sparkle inside a 24x24 viewBox. */
const FOUR_POINT_SPARKLE =
  'M12 1 Q14.2 9.8 23 12 Q14.2 14.2 12 23 Q9.8 14.2 1 12 Q9.8 9.8 12 1 Z';

/**
 * Persistent full-viewport celestial field (36 varied stars across champagne gold & pale gold).
 * Uses independent slow breathing cycles, staggered delays and occasional gentle drift.
 */
const PAGE_STARS: BackgroundStar[] = [
  // Upper sky band (0–25%)
  { id: 's01', shape: 'sparkle', x: 4, y: 7, size: 12, minOpacity: 0.34, peakOpacity: 0.78, fill: '#F0DCA8', delay: '0s', duration: '7.4s' },
  { id: 's02', shape: 'five', x: 14, y: 15, size: 9.5, minOpacity: 0.24, peakOpacity: 0.58, fill: '#D6B776', delay: '2.4s', duration: '8.6s' },
  { id: 's03', shape: 'dot', x: 23, y: 6, size: 4.5, minOpacity: 0.18, peakOpacity: 0.46, fill: '#FFF4D6', delay: '1.1s', duration: '6.9s', drift: { duration: '24s', delay: '0s' } },
  { id: 's04', shape: 'five', x: 34, y: 11, size: 8.5, minOpacity: 0.2, peakOpacity: 0.5, fill: '#F0DCA8', delay: '3.7s', duration: '9.4s', hideOnMobile: true },
  { id: 's05', shape: 'five', x: 56, y: 8, size: 9, minOpacity: 0.22, peakOpacity: 0.54, fill: '#F0DCA8', delay: '4.3s', duration: '8.2s', hideOnMobile: true },
  { id: 's06', shape: 'dot', x: 70, y: 15, size: 4, minOpacity: 0.16, peakOpacity: 0.42, fill: '#FFF4D6', delay: '2.0s', duration: '7.6s' },
  { id: 's07', shape: 'sparkle', x: 84, y: 6, size: 12, minOpacity: 0.34, peakOpacity: 0.78, fill: '#F0DCA8', delay: '1.6s', duration: '7.1s' },
  { id: 's08', shape: 'five', x: 94, y: 15, size: 9.5, minOpacity: 0.24, peakOpacity: 0.58, fill: '#D6B776', delay: '5.1s', duration: '9.1s' },
  { id: 's09', shape: 'five', x: 8, y: 23, size: 8, minOpacity: 0.2, peakOpacity: 0.48, fill: '#B99355', delay: '3.2s', duration: '8.4s' },
  { id: 's10', shape: 'dot', x: 43, y: 20, size: 4.5, minOpacity: 0.16, peakOpacity: 0.42, fill: '#D6B776', delay: '6.0s', duration: '10.2s', hideOnMobile: true },

  // Mid-upper band (25–50%)
  { id: 's11', shape: 'five', x: 3, y: 31, size: 9.5, minOpacity: 0.24, peakOpacity: 0.58, fill: '#D6B776', delay: '2.9s', duration: '7.8s' },
  { id: 's12', shape: 'dot', x: 18, y: 36, size: 4.5, minOpacity: 0.16, peakOpacity: 0.42, fill: '#F0DCA8', delay: '0.4s', duration: '9.6s', drift: { duration: '28s', delay: '-4s' } },
  { id: 's13', shape: 'sparkle', x: 29, y: 29, size: 10.5, minOpacity: 0.26, peakOpacity: 0.66, fill: '#FFF4D6', delay: '4.6s', duration: '8.3s', hideOnMobile: true },
  { id: 's14', shape: 'five', x: 64, y: 27, size: 8.5, minOpacity: 0.2, peakOpacity: 0.5, fill: '#D6B776', delay: '5.5s', duration: '7.6s', hideOnMobile: true },
  { id: 's15', shape: 'five', x: 83, y: 35, size: 8, minOpacity: 0.2, peakOpacity: 0.48, fill: '#B99355', delay: '1.0s', duration: '8.1s' },
  { id: 's16', shape: 'sparkle', x: 95, y: 30, size: 11.5, minOpacity: 0.3, peakOpacity: 0.72, fill: '#F0DCA8', delay: '3.4s', duration: '7.5s' },
  { id: 's17', shape: 'five', x: 9, y: 45, size: 8.5, minOpacity: 0.22, peakOpacity: 0.52, fill: '#B99355', delay: '6.3s', duration: '9.8s' },
  { id: 's18', shape: 'dot', x: 40, y: 44, size: 4, minOpacity: 0.15, peakOpacity: 0.4, fill: '#F0DCA8', delay: '0.7s', duration: '9.2s', hideOnMobile: true },
  { id: 's19', shape: 'dot', x: 58, y: 48, size: 4.5, minOpacity: 0.16, peakOpacity: 0.42, fill: '#D6B776', delay: '4.1s', duration: '11.0s', drift: { duration: '26s', delay: '-8s' }, hideOnMobile: true },
  { id: 's20', shape: 'five', x: 91, y: 46, size: 9, minOpacity: 0.22, peakOpacity: 0.54, fill: '#D6B776', delay: '1.9s', duration: '8.0s' },

  // Mid-lower band (50–75%)
  { id: 's21', shape: 'dot', x: 15, y: 56, size: 5, minOpacity: 0.18, peakOpacity: 0.46, fill: '#F0DCA8', delay: '5.0s', duration: '7.7s' },
  { id: 's22', shape: 'five', x: 5, y: 63, size: 10.5, minOpacity: 0.26, peakOpacity: 0.62, fill: '#F0DCA8', delay: '1.5s', duration: '8.7s' },
  { id: 's23', shape: 'sparkle', x: 27, y: 61, size: 10, minOpacity: 0.24, peakOpacity: 0.6, fill: '#D6B776', delay: '3.9s', duration: '9.3s', hideOnMobile: true },
  { id: 's24', shape: 'five', x: 73, y: 57, size: 8.5, minOpacity: 0.2, peakOpacity: 0.5, fill: '#F0DCA8', delay: '2.6s', duration: '8.9s', hideOnMobile: true },
  { id: 's25', shape: 'dot', x: 87, y: 61, size: 4.5, minOpacity: 0.16, peakOpacity: 0.44, fill: '#D6B776', delay: '0.2s', duration: '7.3s', drift: { duration: '25s', delay: '-6s' } },
  { id: 's26', shape: 'five', x: 96, y: 68, size: 10, minOpacity: 0.26, peakOpacity: 0.62, fill: '#F0DCA8', delay: '4.8s', duration: '8.2s' },
  { id: 's27', shape: 'five', x: 19, y: 73, size: 8.5, minOpacity: 0.2, peakOpacity: 0.48, fill: '#B99355', delay: '3.1s', duration: '9.5s' },
  { id: 's28', shape: 'sparkle', x: 63, y: 71, size: 10.5, minOpacity: 0.26, peakOpacity: 0.64, fill: '#F0DCA8', delay: '1.2s', duration: '9.0s', hideOnMobile: true },
  { id: 's29', shape: 'five', x: 81, y: 70, size: 9, minOpacity: 0.22, peakOpacity: 0.52, fill: '#D6B776', delay: '4.4s', duration: '7.9s' },

  // Lower sky band (75–100%)
  { id: 's30', shape: 'five', x: 6, y: 84, size: 10, minOpacity: 0.24, peakOpacity: 0.58, fill: '#D6B776', delay: '0.9s', duration: '8.6s' },
  { id: 's31', shape: 'dot', x: 15, y: 92, size: 4.5, minOpacity: 0.16, peakOpacity: 0.44, fill: '#FFF4D6', delay: '3.6s', duration: '7.4s', drift: { duration: '22s', delay: '-3s' } },
  { id: 's32', shape: 'sparkle', x: 26, y: 89, size: 11, minOpacity: 0.28, peakOpacity: 0.68, fill: '#F0DCA8', delay: '2.1s', duration: '8.8s' },
  { id: 's33', shape: 'five', x: 49, y: 91, size: 8.5, minOpacity: 0.2, peakOpacity: 0.48, fill: '#B99355', delay: '1.7s', duration: '9.4s', hideOnMobile: true },
  { id: 's34', shape: 'five', x: 69, y: 89, size: 9.5, minOpacity: 0.22, peakOpacity: 0.54, fill: '#D6B776', delay: '0.5s', duration: '8.3s' },
  { id: 's35', shape: 'sparkle', x: 88, y: 83, size: 12, minOpacity: 0.3, peakOpacity: 0.72, fill: '#F0DCA8', delay: '2.3s', duration: '7.2s' },
  { id: 's36', shape: 'five', x: 94, y: 93, size: 8.5, minOpacity: 0.22, peakOpacity: 0.52, fill: '#D6B776', delay: '6.1s', duration: '8.9s' },
];

export const StarfieldBackdrop = memo(function StarfieldBackdrop() {
  return (
    <div
      className="starfield-layer fixed inset-0 z-[5] pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Full-width top moonlight horizon glow visible across the entire header band */}
      <div className="moonlight-top-wash absolute -top-24 left-0 right-0 h-[520px]" />

      {/* Persistent full-page secondary stars: five-point stars, occasional four-point sparkles, tiny dots */}
      {PAGE_STARS.map((star) => {
        const visibilityClass = star.hideOnMobile ? 'hidden sm:block' : 'block';
        const starStyle = {
          width: `${star.size}px`,
          height: `${star.size}px`,
          animationDelay: star.delay,
          animationDuration: star.duration,
          '--star-min': star.minOpacity,
          '--star-peak': star.peakOpacity,
        } as CSSProperties;

        const posStyle: CSSProperties = {
          left: `${star.x}%`,
          top: `${star.y}%`,
        };

        const starEl =
          star.shape === 'dot' ? (
            <span
              className="page-star block rounded-full"
              style={{
                ...starStyle,
                background: `radial-gradient(circle, ${star.fill} 0%, ${star.fill} 48%, transparent 100%)`,
              }}
            />
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="page-star block"
              style={starStyle}
            >
              {star.shape === 'sparkle' ? (
                <path d={FOUR_POINT_SPARKLE} fill={star.fill} />
              ) : (
                <polygon points={FIVE_POINT_STAR} fill={star.fill} />
              )}
            </svg>
          );

        if (star.drift) {
          return (
            <div
              key={star.id}
              className={`page-star-drift-wrap absolute ${visibilityClass}`}
              style={{
                ...posStyle,
                animationDuration: star.drift.duration,
                animationDelay: star.drift.delay,
              }}
            >
              {starEl}
            </div>
          );
        }

        return (
          <div key={star.id} className={`absolute ${visibilityClass}`} style={posStyle}>
            {starEl}
          </div>
        );
      })}
    </div>
  );
});
