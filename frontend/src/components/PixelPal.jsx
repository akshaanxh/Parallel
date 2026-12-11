import React from 'react';

export const PAL_PALETTES = [
  { body: '#8CE99A', cheek: '#FF8787', hat: '#FFD23F', ear: 'frog' },   // lime frog
  { body: '#74C0FC', cheek: '#FFA8A8', hat: '#C6F432', ear: 'horns' },  // sky creature
  { body: '#F783AC', cheek: '#FFE066', hat: '#58C8FF', ear: 'cat' },    // pink cat
  { body: '#B197FC', cheek: '#FFA8A8', hat: '#FFD23F', ear: 'bunny' },  // lavender bunny
  { body: '#FFD43B', cheek: '#FF6B4A', hat: '#8CE99A', ear: 'bear' },   // sun bear
  { body: '#FF8787', cheek: '#FFE066', hat: '#74C0FC', ear: 'sprout' }, // coral sprout
  { body: '#63E6BE', cheek: '#FF8787', hat: '#B197FC', ear: 'cat' },    // mint cat
  { body: '#D0BFFF', cheek: '#FF8787', hat: '#C6F432', ear: 'crown' },  // royal pal
  { body: '#FFA94D', cheek: '#FF6B4A', hat: '#58C8FF', ear: 'bear' },   // tangerine
  { body: '#A9E34B', cheek: '#FF8787', hat: '#FF6B4A', ear: 'horns' },  // lime pal
];

// Deterministic hash from a string to pick a consistent creature palette
export function getPalIndexFromSeed(seed = 'parallel') {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return h % PAL_PALETTES.length;
}

export const PixelPal = ({
  variant = 0,
  size = 36,
  flip = false,
  className = '',
  walking = false,
}) => {
  const pal = PAL_PALETTES[Math.abs(variant) % PAL_PALETTES.length];
  const dark = '#17121f';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 17"
      shapeRendering="crispEdges"
      className={`inline-block shrink-0 select-none ${walking ? 'animate-bounce' : ''} ${className}`}
      style={{
        transform: flip ? 'scaleX(-1)' : undefined,
        animationDuration: walking ? '0.55s' : undefined,
      }}
      aria-hidden="true"
    >
      {/* Ears / Topper */}
      {pal.ear === 'cat' && (
        <>
          <rect x="3" y="2" width="2" height="2" fill={dark} />
          <rect x="11" y="2" width="2" height="2" fill={dark} />
          <rect x="4" y="3" width="1" height="2" fill={pal.body} />
          <rect x="11" y="3" width="1" height="2" fill={pal.body} />
        </>
      )}
      {pal.ear === 'bunny' && (
        <>
          <rect x="4" y="1" width="2" height="4" fill={dark} />
          <rect x="10" y="1" width="2" height="4" fill={dark} />
          <rect x="5" y="2" width="1" height="3" fill={pal.body} />
          <rect x="10" y="2" width="1" height="3" fill={pal.body} />
        </>
      )}
      {pal.ear === 'horns' && (
        <>
          <rect x="3" y="2" width="2" height="3" fill={pal.hat} />
          <rect x="11" y="2" width="2" height="3" fill={pal.hat} />
          <rect x="3" y="2" width="1" height="1" fill={dark} />
          <rect x="12" y="2" width="1" height="1" fill={dark} />
        </>
      )}
      {pal.ear === 'sprout' && (
        <>
          <rect x="7" y="1" width="2" height="3" fill="#4d6b00" />
          <rect x="6" y="1" width="4" height="1" fill={pal.hat} />
        </>
      )}
      {pal.ear === 'crown' && (
        <>
          <rect x="5" y="1" width="6" height="3" fill={pal.hat} />
          <rect x="5" y="1" width="1" height="1" fill={dark} />
          <rect x="10" y="1" width="1" height="1" fill={dark} />
          <rect x="7" y="1" width="2" height="1" fill={dark} />
        </>
      )}
      {pal.ear === 'bear' && (
        <>
          <rect x="3" y="3" width="2" height="2" fill={dark} />
          <rect x="11" y="3" width="2" height="2" fill={dark} />
          <rect x="4" y="4" width="1" height="1" fill={pal.body} />
          <rect x="11" y="4" width="1" height="1" fill={pal.body} />
        </>
      )}
      {pal.ear === 'frog' && (
        <>
          <rect x="3" y="3" width="3" height="2" fill={dark} />
          <rect x="10" y="3" width="3" height="2" fill={dark} />
          <rect x="4" y="4" width="2" height="1" fill={pal.body} />
          <rect x="10" y="4" width="2" height="1" fill={pal.body} />
        </>
      )}

      {/* Outline Top & Sides */}
      <rect x="4" y="4" width="8" height="1" fill={dark} />
      <rect x="3" y="5" width="1" height="1" fill={dark} />
      <rect x="12" y="5" width="1" height="1" fill={dark} />
      <rect x="2" y="6" width="1" height="6" fill={dark} />
      <rect x="13" y="6" width="1" height="6" fill={dark} />
      <rect x="3" y="12" width="1" height="1" fill={dark} />
      <rect x="12" y="12" width="1" height="1" fill={dark} />
      <rect x="4" y="13" width="8" height="1" fill={dark} />

      {/* Body Fill */}
      <rect x="4" y="5" width="8" height="8" fill={pal.body} />
      <rect x="3" y="6" width="1" height="6" fill={pal.body} />
      <rect x="12" y="6" width="1" height="6" fill={pal.body} />

      {/* Little Arms */}
      <rect x="1" y="9" width="1" height="2" fill={dark} />
      <rect x="14" y="9" width="1" height="2" fill={dark} />

      {/* Eyes */}
      <rect x="5" y="7" width="1" height="2" fill={dark} />
      <rect x="10" y="7" width="1" height="2" fill={dark} />

      {/* Cheeks */}
      <rect x="4" y="9" width="2" height="1" fill={pal.cheek} />
      <rect x="10" y="9" width="2" height="1" fill={pal.cheek} />

      {/* Smile */}
      <rect x="7" y="10" width="2" height="1" fill={dark} />

      {/* Feet */}
      <rect x="4" y="14" width="2" height="2" fill={dark} />
      <rect x="10" y="14" width="2" height="2" fill={dark} />
    </svg>
  );
};

const STREET_WALKERS = [
  { variant: 0, left: '6%', flip: false },
  { variant: 4, left: '13%', flip: false },
  { variant: 2, left: '22%', flip: true },
  { variant: 7, left: '31%', flip: false },
  { variant: 5, left: '39%', flip: true },
  { variant: 1, left: '51%', flip: false },
  { variant: 6, left: '60%', flip: true },
  { variant: 3, left: '74%', flip: false },
  { variant: 8, left: '84%', flip: true },
  { variant: 9, left: '92%', flip: false },
];

export const WalkingStreet = () => {
  return (
    <div className="relative w-full h-[58px] arc-floor overflow-hidden my-6 flex items-end select-none">
      {STREET_WALKERS.map((w, idx) => (
        <div
          key={idx}
          className="absolute bottom-[1px] transition-transform duration-300 hover:-translate-y-1.5"
          style={{ left: w.left }}
        >
          <PixelPal variant={w.variant} size={32} flip={w.flip} />
        </div>
      ))}
    </div>
  );
};
