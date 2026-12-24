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
  const gradId = `grad-${motif}-${mode}`;
  const scale = mode === 'closeup' ? 1.85 : 0.9;

  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full block"
      role="img"
      aria-label={`${motif} fabric ${mode === 'closeup' ? 'weave close-up' : 'pattern repeat'}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        {/* Subtle cotton plain-weave texture */}
        <pattern
          id={weaveId}
          width={mode === 'closeup' ? '8' : '5'}
          height={mode === 'closeup' ? '8' : '5'}
          patternUnits="userSpaceOnUse"
        >
          <rect width="8" height="8" fill={primary} />
          <path
            d="M0 4 H8 M4 0 V8"
            stroke="#FAF7F0"
            strokeOpacity={mode === 'closeup' ? '0.13' : '0.07'}
            strokeWidth="0.7"
          />
        </pattern>

        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={primary} />
          <stop offset="52%" stopColor={secondary} />
          <stop offset="100%" stopColor={primary} stopOpacity="0.88" />
        </linearGradient>

        <pattern
          id={patternId}
          width="60"
          height="60"
          patternUnits="userSpaceOnUse"
          patternTransform={`scale(${scale})`}
        >
          <rect width="60" height="60" fill={`url(#${weaveId})`} />

          {motif === 'kawung-indigo' && (
            /* Traditional Kawung intersecting oval geometry */
            <g fill="none">
              <ellipse
                cx="30"
                cy="16"
                rx="8"
                ry="13"
                fill={secondary}
                fillOpacity="0.42"
                stroke={accent}
                strokeWidth="1.2"
              />
              <ellipse
                cx="30"
                cy="44"
                rx="8"
                ry="13"
                fill={secondary}
                fillOpacity="0.42"
                stroke={accent}
                strokeWidth="1.2"
              />
              <ellipse
                cx="16"
                cy="30"
                rx="13"
                ry="8"
                fill={secondary}
                fillOpacity="0.42"
                stroke={accent}
                strokeWidth="1.2"
              />
              <ellipse
                cx="44"
                cy="30"
                rx="13"
                ry="8"
                fill={secondary}
                fillOpacity="0.42"
                stroke={accent}
                strokeWidth="1.2"
              />
              <circle cx="30" cy="30" r="3" fill="#FAF7F0" fillOpacity="0.72" />
              <circle cx="30" cy="16" r="1.6" fill="#FAF7F0" fillOpacity="0.65" />
              <circle cx="30" cy="44" r="1.6" fill="#FAF7F0" fillOpacity="0.65" />
              <circle cx="16" cy="30" r="1.6" fill="#FAF7F0" fillOpacity="0.65" />
              <circle cx="44" cy="30" r="1.6" fill="#FAF7F0" fillOpacity="0.65" />
            </g>
          )}

          {motif === 'parang-sogan' && (
            /* Classic diagonal Parang wave rhythm */
            <g fill="none">
              <path
                d="M-10 20 Q15 0 30 20 T70 20"
                stroke={accent}
                strokeWidth="2.4"
                strokeOpacity="0.72"
              />
              <path
                d="M-10 50 Q15 30 30 50 T70 50"
                stroke={accent}
                strokeWidth="2.4"
                strokeOpacity="0.72"
              />
              <path
                d="M-10 35 Q15 15 30 35 T70 35"
                stroke={secondary}
                strokeWidth="6"
                strokeOpacity="0.48"
              />
              <circle cx="15" cy="14" r="2.2" fill="#FAF7F0" fillOpacity="0.7" />
              <circle cx="45" cy="44" r="2.2" fill="#FAF7F0" fillOpacity="0.7" />
              <path
                d="M0 0 L60 60"
                stroke="#FAF7F0"
                strokeWidth="0.6"
                strokeOpacity="0.22"
                strokeDasharray="3 4"
              />
            </g>
          )}

          {motif === 'botanical-indigo' && (
            /* All-over trailing leaf and vine motif */
            <g fill="none">
              <path
                d="M5 55 Q20 35 30 30 T55 5"
                stroke={accent}
                strokeWidth="1.2"
                strokeOpacity="0.6"
              />
              <path
                d="M18 42 C10 36 10 26 18 24 C24 28 24 38 18 42 Z"
                fill={secondary}
                fillOpacity="0.55"
                stroke={accent}
                strokeWidth="0.9"
              />
              <path
                d="M38 22 C44 14 54 14 52 24 C46 28 40 28 38 22 Z"
                fill={secondary}
                fillOpacity="0.55"
                stroke={accent}
                strokeWidth="0.9"
              />
              <circle cx="42" cy="42" r="5" fill={secondary} fillOpacity="0.45" stroke={accent} strokeWidth="0.9" />
              <circle cx="42" cy="42" r="1.6" fill="#FAF7F0" fillOpacity="0.75" />
              <circle cx="16" cy="14" r="1.6" fill="#FAF7F0" fillOpacity="0.6" />
              <circle cx="28" cy="18" r="1" fill="#FAF7F0" fillOpacity="0.55" />
            </g>
          )}
        </pattern>
      </defs>

      {motif === 'solid-indigo' ? (
        <rect width="400" height="300" fill={`url(#${weaveId})`} />
      ) : motif === 'tonal-indigo' ? (
        <>
          <rect width="400" height="300" fill={`url(#${gradId})`} />
          <ellipse cx="110" cy="95" rx="140" ry="90" fill="#FAF7F0" fillOpacity="0.08" />
          <ellipse cx="305" cy="215" rx="150" ry="100" fill={primary} fillOpacity="0.22" />
          <rect width="400" height="300" fill={`url(#${weaveId})`} fillOpacity="0.32" />
        </>
      ) : motif === 'solid-tonal-indigo' ? (
        /* Split visual clearly contrasting Solid (Polos) on left and Tonal (Gradasi) on right */
        <>
          <rect x="0" y="0" width="200" height="300" fill={`url(#${weaveId})`} />
          <rect x="200" y="0" width="200" height="300" fill={`url(#${gradId})`} />
          <ellipse cx="310" cy="110" rx="110" ry="85" fill="#FAF7F0" fillOpacity="0.11" />
          <ellipse cx="265" cy="235" rx="120" ry="85" fill={primary} fillOpacity="0.26" />
          <rect x="200" y="0" width="200" height="300" fill={`url(#${weaveId})`} fillOpacity="0.25" />
          <line x1="200" y1="0" x2="200" y2="300" stroke="#FAF7F0" strokeOpacity="0.4" strokeWidth="1" />
          <text x="16" y="26" fill="#FAF7F0" fillOpacity="0.88" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
            Solid (Polos)
          </text>
          <text x="216" y="26" fill="#FAF7F0" fillOpacity="0.88" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
            Tonal (Gradasi)
          </text>
        </>
      ) : (
        <rect width="400" height="300" fill={`url(#${patternId})`} />
      )}

      {/* Subtle close-up scale reference line */}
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
          <line x1="20" y1="270" x2="92" y2="270" stroke="#FAF7F0" strokeWidth="1.5" strokeOpacity="0.78" />
          <line x1="20" y1="265" x2="20" y2="275" stroke="#FAF7F0" strokeWidth="1.5" strokeOpacity="0.78" />
          <line x1="92" y1="265" x2="92" y2="275" stroke="#FAF7F0" strokeWidth="1.5" strokeOpacity="0.78" />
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
                ? motif === 'solid-tonal-indigo'
                  ? 'Solid & tonal preview'
                  : 'Motif repeat preview'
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
                {motif === 'solid-tonal-indigo' ? 'Finish' : 'Repeat'}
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
