import { useState } from 'react';
import { MotifVisualType } from '../data/products';

interface BatikMotifSvgProps {
  motif: MotifVisualType;
  palette: [string, string, string];
  mode: 'repeat' | 'closeup';
}

export function BatikMotifSvg({ motif, palette, mode }: BatikMotifSvgProps) {
  const [primary, secondary, accent] = palette;
  const patternId = `batik-${motif}-${mode}`;
  const weaveId = `weave-${motif}-${mode}`;
  const scale = mode === 'closeup' ? 1.85 : 0.9;

  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full block"
      role="img"
      aria-label={`${motif} batik ${mode === 'closeup' ? 'close-up weave' : 'full pattern repeat'}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        {/* Subtle cotton plain-weave texture */}
        <pattern id={weaveId} width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill={primary} />
          <path d="M0 3 H6 M3 0 V6" stroke="#FAF7F0" strokeOpacity="0.06" strokeWidth="0.7" />
        </pattern>

        <pattern
          id={patternId}
          width="60"
          height="60"
          patternUnits="userSpaceOnUse"
          patternTransform={`scale(${scale})`}
        >
          <rect width="60" height="60" fill={`url(#${weaveId})`} />

          {(motif === 'floral-indigo' || motif === 'botanical-tonal' || motif === 'htamein-floral') && (
            <g fill="none" stroke={accent} strokeWidth="1.4" strokeOpacity="0.9">
              <circle cx="30" cy="30" r="9" stroke={secondary} strokeWidth="1.2" />
              <path d="M30 10 C35 20, 35 20, 30 28 C25 20, 25 20, 30 10 Z" fill={accent} fillOpacity="0.32" />
              <path d="M30 50 C35 40, 35 40, 30 32 C25 40, 25 40, 30 50 Z" fill={accent} fillOpacity="0.32" />
              <path d="M10 30 C20 25, 20 25, 28 30 C20 35, 20 35, 10 30 Z" fill={secondary} fillOpacity="0.45" />
              <path d="M50 30 C40 25, 40 25, 32 30 C40 35, 40 35, 50 30 Z" fill={secondary} fillOpacity="0.45" />
              <circle cx="10" cy="10" r="2.2" fill="#FAF7F0" fillOpacity="0.55" stroke="none" />
              <circle cx="50" cy="50" r="2.2" fill="#FAF7F0" fillOpacity="0.55" stroke="none" />
              <circle cx="50" cy="10" r="1.5" fill={accent} stroke="none" />
              <circle cx="10" cy="50" r="1.5" fill={accent} stroke="none" />
            </g>
          )}

          {(motif === 'marbled-teal' || motif === 'combed-artisan') && (
            <g fill="none" strokeLinecap="round">
              <path
                d="M0 15 Q15 5, 30 15 T60 15"
                stroke={secondary}
                strokeWidth="3.5"
                strokeOpacity="0.6"
              />
              <path
                d="M0 35 Q15 45, 30 35 T60 35"
                stroke={accent}
                strokeWidth="2.2"
                strokeOpacity="0.5"
              />
              <path
                d="M0 52 Q20 42, 40 52 T60 52"
                stroke="#FAF7F0"
                strokeWidth="0.9"
                strokeOpacity="0.35"
                strokeDasharray="3 4"
              />
              <circle cx="18" cy="25" r="2" fill="#FAF7F0" fillOpacity="0.4" />
              <circle cx="44" cy="44" r="1.6" fill={accent} fillOpacity="0.65" />
            </g>
          )}

          {(motif === 'sogan-shirt' || motif === 'primisima-shirt' || motif === 'canting-drawn') && (
            /* Traditional Kawung intersecting oval geometry */
            <g fill="none">
              <ellipse cx="30" cy="16" rx="8" ry="13" fill={secondary} fillOpacity="0.36" stroke={accent} strokeWidth="1.3" />
              <ellipse cx="30" cy="44" rx="8" ry="13" fill={secondary} fillOpacity="0.36" stroke={accent} strokeWidth="1.3" />
              <ellipse cx="16" cy="30" rx="13" ry="8" fill={secondary} fillOpacity="0.36" stroke={accent} strokeWidth="1.3" />
              <ellipse cx="44" cy="30" rx="13" ry="8" fill={secondary} fillOpacity="0.36" stroke={accent} strokeWidth="1.3" />
              <circle cx="30" cy="30" r="3" fill="#FAF7F0" fillOpacity="0.7" />
              <circle cx="30" cy="16" r="1.6" fill="#FAF7F0" fillOpacity="0.65" />
              <circle cx="30" cy="44" r="1.6" fill="#FAF7F0" fillOpacity="0.65" />
              <circle cx="16" cy="30" r="1.6" fill="#FAF7F0" fillOpacity="0.65" />
              <circle cx="44" cy="30" r="1.6" fill="#FAF7F0" fillOpacity="0.65" />
            </g>
          )}

          {(motif === 'longyi-panel' || motif === 'paso-tubular' || motif === 'finished-shirt') && (
            /* Parang diagonal blade motif & geometric stripe bands */
            <g fill="none">
              <path
                d="M-10 20 L20 -10 M0 40 L40 0 M10 60 L60 10 M30 70 L70 30"
                stroke={secondary}
                strokeWidth="4.2"
                strokeOpacity="0.55"
              />
              <path
                d="M-10 30 L30 -10 M0 50 L50 0 M20 60 L60 20"
                stroke={accent}
                strokeWidth="1.5"
                strokeOpacity="0.85"
                strokeDasharray="4 3"
              />
              <circle cx="15" cy="15" r="2" fill="#FAF7F0" fillOpacity="0.55" />
              <circle cx="45" cy="45" r="2" fill="#FAF7F0" fillOpacity="0.55" />
            </g>
          )}

          {(motif === 'precut-squares-5' || motif === 'precut-strips' || motif === 'precut-squares-10') && (
            <g fill="none">
              <rect x="4" y="4" width="24" height="24" fill={secondary} fillOpacity="0.38" stroke={accent} strokeWidth="1.1" />
              <rect x="32" y="32" width="24" height="24" fill={accent} fillOpacity="0.32" stroke="#FAF7F0" strokeOpacity="0.45" strokeWidth="1" />
              <path d="M32 16 H56 M44 4 V28" stroke="#FAF7F0" strokeOpacity="0.45" strokeWidth="1.2" />
              <circle cx="16" cy="44" r="7" stroke={secondary} strokeWidth="1.4" />
              <circle cx="16" cy="44" r="2.2" fill="#FAF7F0" fillOpacity="0.6" />
            </g>
          )}
        </pattern>
      </defs>

      <rect width="400" height="300" fill={`url(#${patternId})`} />

      {/* Subtle close-up thread reticle / scale reference in closeup mode */}
      {mode === 'closeup' && (
        <g>
          <rect
            x="16"
            y="16"
            width="368"
            height="268"
            fill="none"
            stroke="#FAF7F0"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
          <line x1="20" y1="270" x2="92" y2="270" stroke="#FAF7F0" strokeWidth="1.5" strokeOpacity="0.75" />
          <line x1="20" y1="265" x2="20" y2="275" stroke="#FAF7F0" strokeWidth="1.5" strokeOpacity="0.75" />
          <line x1="92" y1="265" x2="92" y2="275" stroke="#FAF7F0" strokeWidth="1.5" strokeOpacity="0.75" />
        </g>
      )}
    </svg>
  );
}

interface ProductVisualFrameProps {
  imageUrl: string;
  imageAlt: string;
  imageLabel: string;
  motif: MotifVisualType;
  palette: [string, string, string];
  title: string;
  allowToggle?: boolean;
  defaultView?: 'studio' | 'repeat' | 'closeup';
  aspectClass?: string;
}

export function ProductVisualFrame({
  imageUrl,
  imageAlt,
  imageLabel,
  motif,
  palette,
  title,
  allowToggle = true,
  defaultView = 'studio',
  aspectClass = 'aspect-[4/3]',
}: ProductVisualFrameProps) {
  const [view, setView] = useState<'studio' | 'repeat' | 'closeup'>(defaultView);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative w-full overflow-hidden bg-sand">
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-sand`}>
        {view === 'studio' && !imgFailed ? (
          <img
            src={imageUrl}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : view === 'studio' && imgFailed ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-sand">
            <BatikMotifSvg motif={motif} palette={palette} mode="repeat" />
            <span className="sr-only">{title}</span>
          </div>
        ) : (
          <BatikMotifSvg
            motif={motif}
            palette={palette}
            mode={view === 'closeup' ? 'closeup' : 'repeat'}
          />
        )}

        {/* Measured subtle scrim at bottom for legible captions */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-ink/60 via-ink/20 to-transparent"
        />

        <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium tracking-wide text-ivory/95">
            {view === 'studio'
              ? imageLabel
              : view === 'repeat'
                ? 'Motif repeat preview'
                : 'Weave close-up'}
          </span>

          {allowToggle && (
            <div
              className="flex items-center bg-ivory/95 border border-border rounded-md p-0.5 shadow-sm"
              role="group"
              aria-label="Inspect product imagery"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setView('studio');
                }}
                className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                  view === 'studio'
                    ? 'bg-indigo text-ivory'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Photo
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setView('repeat');
                }}
                className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                  view === 'repeat'
                    ? 'bg-indigo text-ivory'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Repeat
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setView('closeup');
                }}
                className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                  view === 'closeup'
                    ? 'bg-indigo text-ivory'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Close-up
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
