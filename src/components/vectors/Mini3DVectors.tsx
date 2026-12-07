import { useId, type ReactNode } from 'react';

export type Mini3DSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
export type Mini3DTone = 'crimson' | 'blue' | 'amber' | 'emerald' | 'zinc';
export type PointerDirection = 'right' | 'left' | 'up' | 'down' | 'up-right';

export interface Mini3DVectorProps {
  size?: Mini3DSize;
  className?: string;
  interactive?: boolean;
  title?: string;
}

const SIZE_MAP: Record<Exclude<Mini3DSize, number>, number> = {
  xs: 16,
  sm: 20,
  md: 28,
  lg: 36,
  xl: 48,
};

function resolveSizePx(size: Mini3DSize = 'md'): number {
  return typeof size === 'number' ? size : SIZE_MAP[size];
}

function useSvgIds(...names: string[]): string[] {
  const raw = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return names.map((name) => `m3d-${raw}-${name}`);
}

interface VectorFrameProps extends Mini3DVectorProps {
  viewBox?: string;
  children: ReactNode;
}

function VectorFrame({
  size = 'md',
  className = '',
  interactive = false,
  title,
  viewBox = '0 0 32 32',
  children,
}: VectorFrameProps) {
  const px = resolveSizePx(size);
  const interactiveCls = interactive
    ? 'transition-transform duration-200 ease-out will-change-transform group-hover:-translate-y-0.5 group-hover:scale-105 hover:-translate-y-0.5 hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none'
    : '';

  return (
    <svg
      width={px}
      height={px}
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`shrink-0 select-none overflow-visible ${interactiveCls} ${className}`}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

/* ============================================================================
 * 1. SEMANTIC STATUS & ALERT 3D VECTORS
 * ============================================================================ */

export function Vector3DSuccess(props: Mini3DVectorProps) {
  const [face, rim, sheen, shadow] = useSvgIds('face', 'rim', 'sheen', 'shadow');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={face} x1="6" y1="4" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={rim} x1="6" y1="20" x2="26" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#065F46" />
          <stop offset="100%" stopColor="#022C22" />
        </linearGradient>
        <linearGradient id={sheen} x1="8" y1="4" x2="20" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={shadow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#064E3B" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#064E3B" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="16" cy="28.2" rx="9.5" ry="2.2" fill={`url(#${shadow})`} />
      {/* Extruded 3D bottom rim */}
      <circle cx="16" cy="17.4" r="11.2" fill={`url(#${rim})`} />
      {/* Raised octagonal-feel beveled disc */}
      <circle cx="16" cy="14.6" r="11.2" fill={`url(#${face})`} stroke="#6EE7B7" strokeOpacity="0.55" strokeWidth="0.8" />
      <path d="M7.5 11.8C9.2 6.8 14.8 4.4 20.4 5.8C15.5 7.4 10.6 10.1 7.5 11.8Z" fill={`url(#${sheen})`} />
      {/* Checkmark shadow + crisp white check */}
      <path
        d="M11.2 15.6L14.4 18.8L21.3 11.7"
        stroke="#064E3B"
        strokeOpacity="0.35"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.2 14.6L14.4 17.8L21.3 10.7"
        stroke="#FFFFFF"
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </VectorFrame>
  );
}

export function Vector3DError(props: Mini3DVectorProps) {
  const [face, rim, sheen, shadow] = useSvgIds('face', 'rim', 'sheen', 'shadow');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={face} x1="6" y1="4" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="50%" stopColor="#DC143C" />
          <stop offset="100%" stopColor="#9F1239" />
        </linearGradient>
        <linearGradient id={rim} x1="6" y1="19" x2="26" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#881337" />
          <stop offset="100%" stopColor="#4C0519" />
        </linearGradient>
        <linearGradient id={sheen} x1="8" y1="4" x2="22" y2="15" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={shadow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#881337" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#881337" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="16" cy="28.3" rx="9.5" ry="2.2" fill={`url(#${shadow})`} />
      {/* Extruded octagon prism */}
      <path
        d="M11.6 6.8H20.4L26.6 13V21.8L20.4 28H11.6L5.4 21.8V13L11.6 6.8Z"
        fill={`url(#${rim})`}
      />
      <path
        d="M11.6 4.2H20.4L26.6 10.4V19.2L20.4 25.4H11.6L5.4 19.2V10.4L11.6 4.2Z"
        fill={`url(#${face})`}
        stroke="#FDA4AF"
        strokeOpacity="0.55"
        strokeWidth="0.8"
      />
      <path
        d="M12 4.8H20L24.5 9.3L16 11.8L7.5 9.3L12 4.8Z"
        fill={`url(#${sheen})`}
      />
      {/* Shadow + crisp X mark */}
      <path
        d="M12.3 12L19.7 19.4M19.7 12L12.3 19.4"
        stroke="#4C0519"
        strokeOpacity="0.35"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M12.3 11.1L19.7 18.5M19.7 11.1L12.3 18.5"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </VectorFrame>
  );
}

export function Vector3DWarning(props: Mini3DVectorProps) {
  const [face, rim, sheen, shadow] = useSvgIds('face', 'rim', 'sheen', 'shadow');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={face} x1="8" y1="4" x2="25" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id={rim} x1="6" y1="20" x2="26" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#92400E" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <linearGradient id={sheen} x1="10" y1="5" x2="20" y2="17" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={shadow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#78350F" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#78350F" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="16" cy="28.3" rx="10.2" ry="2.2" fill={`url(#${shadow})`} />
      {/* Extruded base triangle */}
      <path
        d="M14.1 6.7C14.9 5.2 17.1 5.2 17.9 6.7L27.4 23.8C28.2 25.3 27.1 27.1 25.4 27.1H6.6C4.9 27.1 3.8 25.3 4.6 23.8L14.1 6.7Z"
        fill={`url(#${rim})`}
      />
      {/* Front bevel triangle */}
      <path
        d="M14.1 4.2C14.9 2.7 17.1 2.7 17.9 4.2L27.4 21.4C28.2 22.9 27.1 24.7 25.4 24.7H6.6C4.9 24.7 3.8 22.9 4.6 21.4L14.1 4.2Z"
        fill={`url(#${face})`}
        stroke="#FDE68A"
        strokeOpacity="0.7"
        strokeWidth="0.8"
      />
      <path d="M16 4.5L21 13.8L12.5 11.2L16 4.5Z" fill={`url(#${sheen})`} />
      {/* Crisp Exclamation */}
      <path
        d="M16 10.6V16.6"
        stroke="#451A03"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="16" cy="20.2" r="1.45" fill="#451A03" />
    </VectorFrame>
  );
}

export function Vector3DInfo(props: Mini3DVectorProps) {
  const [face, rim, sheen, shadow] = useSvgIds('face', 'rim', 'sheen', 'shadow');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={face} x1="6" y1="4" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="50%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#003893" />
        </linearGradient>
        <linearGradient id={rim} x1="6" y1="20" x2="26" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={sheen} x1="7" y1="4" x2="21" y2="15" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={shadow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#003893" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#003893" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="16" cy="28.3" rx="9.5" ry="2.2" fill={`url(#${shadow})`} />
      <rect x="5" y="6.8" width="22" height="21" rx="6.5" fill={`url(#${rim})`} />
      <rect
        x="5"
        y="4.2"
        width="22"
        height="21"
        rx="6.5"
        fill={`url(#${face})`}
        stroke="#93C5FD"
        strokeOpacity="0.55"
        strokeWidth="0.8"
      />
      <path d="M8.5 5.2H23.5C21 9.5 12 10.8 7 8.5C7 6.5 7.5 5.2 8.5 5.2Z" fill={`url(#${sheen})`} />
      <circle cx="16" cy="10.2" r="1.45" fill="#FFFFFF" />
      <path d="M16 14V19.8" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
    </VectorFrame>
  );
}

export function Vector3DOffline(props: Mini3DVectorProps) {
  const [face, rim, slash] = useSvgIds('face', 'rim', 'slash');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={face} x1="5" y1="5" x2="26" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={rim} x1="6" y1="18" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#78350F" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <linearGradient id={slash} x1="6" y1="6" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#DC143C" />
        </linearGradient>
      </defs>

      <rect x="4.5" y="7" width="23" height="20.5" rx="6" fill={`url(#${rim})`} />
      <rect x="4.5" y="4.5" width="23" height="20.5" rx="6" fill={`url(#${face})`} stroke="#FDE68A" strokeOpacity="0.6" strokeWidth="0.8" />
      <path d="M9.2 12.2C13 9.2 19 9.2 22.8 12.2" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
      <path d="M11.8 15.4C14.2 13.6 17.8 13.6 20.2 15.4" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="18.9" r="1.4" fill="#451A03" />
      <path d="M8.5 21.5L23.5 7.5" stroke="#FFFBEB" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M8.5 21.5L23.5 7.5" stroke={`url(#${slash})`} strokeWidth="1.9" strokeLinecap="round" />
    </VectorFrame>
  );
}

export function Vector3DLock(props: Mini3DVectorProps) {
  const [body, rim, shackle, shadow] = useSvgIds('body', 'rim', 'shackle', 'shadow');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={body} x1="7" y1="12" x2="25" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="55%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#003893" />
        </linearGradient>
        <linearGradient id={rim} x1="7" y1="22" x2="25" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={shackle} x1="10" y1="4" x2="22" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <radialGradient id={shadow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="16" cy="28.6" rx="9" ry="2" fill={`url(#${shadow})`} />
      {/* Shackle */}
      <path
        d="M11.2 13.5V9.5C11.2 6.8 13.3 4.8 16 4.8C18.7 4.8 20.8 6.8 20.8 9.5V13.5"
        stroke={`url(#${shackle})`}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Lock body base & face */}
      <rect x="7" y="13.8" width="18" height="14" rx="4" fill={`url(#${rim})`} />
      <rect
        x="7"
        y="12"
        width="18"
        height="13.5"
        rx="4"
        fill={`url(#${body})`}
        stroke="#93C5FD"
        strokeOpacity="0.5"
        strokeWidth="0.8"
      />
      {/* Keyhole */}
      <circle cx="16" cy="17.5" r="1.8" fill="#FDE68A" />
      <path d="M15.1 18.6H16.9L17.3 22H14.7L15.1 18.6Z" fill="#FDE68A" />
    </VectorFrame>
  );
}

/* ============================================================================
 * 2. POINTING, DIRECTION & GUIDANCE 3D VECTORS
 * ============================================================================ */

const POINTER_TONES: Record<
  Mini3DTone,
  { top: string; mid: string; bot: string; rim: string; stroke: string }
> = {
  crimson: {
    top: '#FB7185',
    mid: '#DC143C',
    bot: '#9F1239',
    rim: '#6B0F26',
    stroke: '#FDA4AF',
  },
  blue: {
    top: '#60A5FA',
    mid: '#2563EB',
    bot: '#003893',
    rim: '#172554',
    stroke: '#BFDBFE',
  },
  amber: {
    top: '#FDE68A',
    mid: '#F59E0B',
    bot: '#B45309',
    rim: '#78350F',
    stroke: '#FEF3C7',
  },
  emerald: {
    top: '#6EE7B7',
    mid: '#10B981',
    bot: '#047857',
    rim: '#064E3B',
    stroke: '#A7F3D0',
  },
  zinc: {
    top: '#E4E4E7',
    mid: '#71717A',
    bot: '#3F3F46',
    rim: '#18181B',
    stroke: '#F4F4F5',
  },
};

const POINTER_ROTATION: Record<PointerDirection, number> = {
  right: 0,
  down: 90,
  left: 180,
  up: -90,
  'up-right': -45,
};

export function Vector3DPointer({
  direction = 'right',
  tone = 'crimson',
  ...props
}: Mini3DVectorProps & { direction?: PointerDirection; tone?: Mini3DTone }) {
  const [face, rim] = useSvgIds('face', 'rim');
  const palette = POINTER_TONES[tone];
  const deg = POINTER_ROTATION[direction];

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={face} x1="5" y1="6" x2="27" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.top} />
          <stop offset="50%" stopColor={palette.mid} />
          <stop offset="100%" stopColor={palette.bot} />
        </linearGradient>
        <linearGradient id={rim} x1="5" y1="16" x2="27" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.bot} />
          <stop offset="100%" stopColor={palette.rim} />
        </linearGradient>
      </defs>

      <g transform={`rotate(${deg} 16 16)`}>
        {/* Extruded 3D arrow prism shadow rim */}
        <path
          d="M5.5 14.5H17.2V10.6C17.2 9.5 18.5 8.9 19.3 9.7L27.1 17C27.7 17.6 27.7 18.6 27.1 19.2L19.3 26.5C18.5 27.3 17.2 26.7 17.2 25.6V21.7H5.5C4.7 21.7 4 21 4 20.2V16C4 15.2 4.7 14.5 5.5 14.5Z"
          fill={`url(#${rim})`}
        />
        {/* Top bevel arrow prism */}
        <path
          d="M5.5 12H17.2V8.1C17.2 7 18.5 6.4 19.3 7.2L27.1 14.5C27.7 15.1 27.7 16.1 27.1 16.7L19.3 24C18.5 24.8 17.2 24.2 17.2 23.1V19.2H5.5C4.7 19.2 4 18.5 4 17.7V13.5C4 12.7 4.7 12 5.5 12Z"
          fill={`url(#${face})`}
          stroke={palette.stroke}
          strokeOpacity="0.6"
          strokeWidth="0.75"
        />
        <path
          d="M6 13.4H16.5L14 15.2H6V13.4Z"
          fill="#FFFFFF"
          fillOpacity="0.28"
        />
      </g>
    </VectorFrame>
  );
}

export function Vector3DCompass(props: Mini3DVectorProps) {
  const [ring, dial, needleRed, needleBlue] = useSvgIds('ring', 'dial', 'nred', 'nblue');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={ring} x1="4" y1="4" x2="28" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="50%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <radialGradient id={dial} cx="0.35" cy="0.3" r="0.7">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </radialGradient>
        <linearGradient id={needleRed} x1="16" y1="8" x2="22" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#DC143C" />
        </linearGradient>
        <linearGradient id={needleBlue} x1="10" y1="16" x2="16" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#003893" />
        </linearGradient>
      </defs>

      <circle cx="16" cy="17.8" r="11.5" fill="#0F172A" fillOpacity="0.32" />
      <circle cx="16" cy="15.5" r="11.5" fill={`url(#${ring})`} />
      <circle cx="16" cy="15.5" r="8.6" fill={`url(#${dial})`} stroke="#CBD5E1" strokeWidth="0.6" />
      <path d="M21.4 10.1L17.6 17.1L14.4 13.9L21.4 10.1Z" fill={`url(#${needleRed})`} />
      <path d="M10.6 20.9L14.4 13.9L17.6 17.1L10.6 20.9Z" fill={`url(#${needleBlue})`} />
      <circle cx="16" cy="15.5" r="1.5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="0.7" />
    </VectorFrame>
  );
}

export function Vector3DTarget(props: Mini3DVectorProps) {
  const [outer, mid, core, dart] = useSvgIds('outer', 'mid', 'core', 'dart');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={outer} x1="4" y1="4" x2="26" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#DC143C" />
        </linearGradient>
        <linearGradient id={mid} x1="8" y1="8" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
        <linearGradient id={core} x1="12" y1="12" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#003893" />
        </linearGradient>
        <linearGradient id={dart} x1="16" y1="4" x2="28" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      <circle cx="15" cy="18.2" r="10.8" fill="#881337" fillOpacity="0.4" />
      <circle cx="15" cy="16" r="10.8" fill={`url(#${outer})`} stroke="#FDA4AF" strokeOpacity="0.6" strokeWidth="0.7" />
      <circle cx="15" cy="16" r="7.2" fill={`url(#${mid})`} />
      <circle cx="15" cy="16" r="3.6" fill={`url(#${core})`} />
      {/* 3D Pin/Dart pointing straight to bullseye */}
      <path d="M15.4 15.6L26 5" stroke="#1E293B" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M23.2 4.6L26.8 4.2L26.4 7.8L22.8 8.2L23.2 4.6Z" fill={`url(#${dart})`} />
      <circle cx="15" cy="16" r="1.2" fill="#FFFFFF" />
    </VectorFrame>
  );
}

export function Vector3DFlag(props: Mini3DVectorProps) {
  const [pennant, mast, base] = useSvgIds('pennant', 'mast', 'base');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={pennant} x1="10" y1="5" x2="26" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={mast} x1="8" y1="4" x2="11" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id={base} x1="6" y1="24" x2="16" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      <ellipse cx="10.5" cy="27.2" rx="4.5" ry="1.8" fill={`url(#${base})`} />
      <path d="M10.5 7.2L25.2 9.4L21.5 13.8L25.2 18.2L10.5 19.6V7.2Z" fill="#92400E" />
      <path
        d="M10.5 5.4L24.8 7.5L21 11.9L24.8 16.3L10.5 17.6V5.4Z"
        fill={`url(#${pennant})`}
        stroke="#FEF3C7"
        strokeOpacity="0.65"
        strokeWidth="0.7"
      />
      <rect x="8.2" y="4.2" width="2.8" height="22.8" rx="1.4" fill={`url(#${mast})`} />
      <circle cx="9.6" cy="4.2" r="1.6" fill="#F59E0B" />
    </VectorFrame>
  );
}

/* ============================================================================
 * 3. ACADEMIC, ASSESSMENT & INTERACTIVE 3D VECTORS
 * ============================================================================ */

export function Vector3DBook(props: Mini3DVectorProps) {
  const [cover, leftPage, rightPage, ribbon] = useSvgIds('cover', 'lpage', 'rpage', 'ribbon');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={cover} x1="3" y1="10" x2="29" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#003893" />
        </linearGradient>
        <linearGradient id={leftPage} x1="5" y1="6" x2="16" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
        <linearGradient id={rightPage} x1="16" y1="6" x2="27" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id={ribbon} x1="18" y1="12" x2="22" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#DC143C" />
        </linearGradient>
      </defs>

      {/* Hardcover base */}
      <path d="M3.5 11.5L16 14.5L28.5 11.5V24.5L16 27.6L3.5 24.5V11.5Z" fill="#0F172A" fillOpacity="0.32" />
      <path d="M3.5 9.8L16 12.8L28.5 9.8V23L16 26L3.5 23V9.8Z" fill={`url(#${cover})`} />
      {/* Left & Right Open Pages */}
      <path
        d="M5.2 8.2C9.5 6.8 13.5 7.4 16 9.8V23.4C13.3 21.4 9.5 20.8 5.2 21.8V8.2Z"
        fill={`url(#${leftPage})`}
        stroke="#CBD5E1"
        strokeWidth="0.6"
      />
      <path
        d="M26.8 8.2C22.5 6.8 18.5 7.4 16 9.8V23.4C18.7 21.4 22.5 20.8 26.8 21.8V8.2Z"
        fill={`url(#${rightPage})`}
        stroke="#CBD5E1"
        strokeWidth="0.6"
      />
      {/* Page text lines */}
      <path d="M7.6 11.5L13.5 12.3M7.6 14.5L13.5 15.3M7.6 17.5L12.2 18.1" stroke="#94A3B8" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M18.5 12.3L24.4 11.5M18.5 15.3L24.4 14.5" stroke="#94A3B8" strokeWidth="1.1" strokeLinecap="round" />
      {/* Crimson ribbon bookmark */}
      <path d="M19.8 13.5H22.6V26.2L21.2 24.5L19.8 26.2V13.5Z" fill={`url(#${ribbon})`} />
    </VectorFrame>
  );
}

export function Vector3DQuizCard(props: Mini3DVectorProps) {
  const [back, sheet, badge] = useSvgIds('back', 'sheet', 'badge');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={back} x1="7" y1="6" x2="27" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id={sheet} x1="5" y1="4" x2="24" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
        <linearGradient id={badge} x1="18" y1="16" x2="28" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>

      <rect x="8.5" y="6.2" width="18" height="21.5" rx="3.2" fill={`url(#${back})`} />
      <rect
        x="5.5"
        y="4"
        width="18"
        height="21.5"
        rx="3.2"
        fill={`url(#${sheet})`}
        stroke="#CBD5E1"
        strokeWidth="0.8"
      />
      {/* OMR rows */}
      <circle cx="9.6" cy="9.5" r="1.7" fill="#1D4ED8" />
      <path d="M13 9.5H19.6" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="9.6" cy="14.5" r="1.7" fill="#DC143C" />
      <path d="M13 14.5H18.4" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="9.6" cy="19.5" r="1.7" stroke="#94A3B8" strokeWidth="1.2" />
      <path d="M13 19.5H17.2" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
      {/* Floating 3D Check Disc */}
      <circle cx="22.8" cy="22.2" r="5.6" fill="#064E3B" />
      <circle cx="22.8" cy="21" r="5.6" fill={`url(#${badge})`} stroke="#A7F3D0" strokeWidth="0.7" />
      <path d="M20.3 21.1L22 22.8L25.4 19.2" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </VectorFrame>
  );
}

export function Vector3DPenScroll(props: Mini3DVectorProps) {
  const [paper, pen, nib] = useSvgIds('paper', 'pen', 'nib');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={paper} x1="5" y1="4" x2="23" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
        <linearGradient id={pen} x1="16" y1="6" x2="28" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#003893" />
        </linearGradient>
        <linearGradient id={nib} x1="13" y1="16" x2="18" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      <rect x="6.5" y="6.2" width="17" height="22" rx="3" fill="#334155" fillOpacity="0.22" />
      <rect x="5" y="4" width="17.5" height="22" rx="3" fill={`url(#${paper})`} stroke="#CBD5E1" strokeWidth="0.8" />
      <path d="M8.5 9.2H18.2M8.5 13H16.2M8.5 16.8H14.2M8.5 20.6H17.5" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
      {/* 3D Pen */}
      <path d="M16.2 17.5L25.4 8.3C26.3 7.4 27.7 7.4 28.5 8.3C29.4 9.1 29.4 10.5 28.5 11.4L19.3 20.6L16.2 17.5Z" fill={`url(#${pen})`} stroke="#93C5FD" strokeWidth="0.6" />
      <path d="M16.2 17.5L19.3 20.6L14.3 22.3L16.2 17.5Z" fill={`url(#${nib})`} />
    </VectorFrame>
  );
}

export function Vector3DTimer(props: Mini3DVectorProps) {
  const [caseGrad, rim, dial, hand] = useSvgIds('case', 'rim', 'dial', 'hand');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={caseGrad} x1="6" y1="7" x2="26" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="55%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#003893" />
        </linearGradient>
        <linearGradient id={rim} x1="6" y1="18" x2="26" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <radialGradient id={dial} cx="0.35" cy="0.3" r="0.7">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </radialGradient>
        <linearGradient id={hand} x1="16" y1="12" x2="21" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#DC143C" />
        </linearGradient>
      </defs>

      {/* Top crown */}
      <rect x="13.5" y="3" width="5" height="3.2" rx="1.2" fill="#F59E0B" />
      <path d="M23.5 7.2L26 9.5" stroke="#1D4ED8" strokeWidth="2.4" strokeLinecap="round" />
      {/* 3D Body */}
      <circle cx="16" cy="18.6" r="10.4" fill={`url(#${rim})`} />
      <circle cx="16" cy="16.4" r="10.4" fill={`url(#${caseGrad})`} stroke="#BFDBFE" strokeOpacity="0.6" strokeWidth="0.8" />
      <circle cx="16" cy="16.4" r="7.5" fill={`url(#${dial})`} />
      <path d="M16 11.6V16.4L19.6 18.8" stroke={`url(#${hand})`} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="16.4" r="1.3" fill="#003893" />
    </VectorFrame>
  );
}

export function Vector3DFolderUpload(props: Mini3DVectorProps) {
  const [back, front, arrow] = useSvgIds('back', 'front', 'arrow');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={back} x1="4" y1="8" x2="28" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E40AF" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={front} x1="3" y1="13" x2="29" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#003893" />
        </linearGradient>
        <linearGradient id={arrow} x1="16" y1="4" x2="16" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#DC143C" />
        </linearGradient>
      </defs>

      <path d="M4.5 9.5C4.5 8.1 5.6 7 7 7H13L15.4 9.6H25C26.4 9.6 27.5 10.7 27.5 12.1V24C27.5 25.4 26.4 26.5 25 26.5H7C5.6 26.5 4.5 25.4 4.5 24V9.5Z" fill={`url(#${back})`} />
      {/* Floating document sheet */}
      <rect x="9" y="8" width="14" height="12" rx="2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.7" />
      {/* Front tilted tray */}
      <path
        d="M3.5 14.5C3.5 13.4 4.4 12.5 5.5 12.5H26.5C27.6 12.5 28.5 13.4 28.5 14.5L27 24.6C26.8 25.7 25.9 26.5 24.8 26.5H7.2C6.1 26.5 5.2 25.7 5 24.6L3.5 14.5Z"
        fill={`url(#${front})`}
        stroke="#93C5FD"
        strokeOpacity="0.6"
        strokeWidth="0.8"
      />
      {/* Crisp Upload Pointer Arrow */}
      <path
        d="M16 5L20.5 9.8H17.6V15.4H14.4V9.8H11.5L16 5Z"
        fill={`url(#${arrow})`}
        stroke="#FFFFFF"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
    </VectorFrame>
  );
}

export function Vector3DLinkGlobe(props: Mini3DVectorProps) {
  const [orb, ring, dot] = useSvgIds('orb', 'ring', 'dot');

  return (
    <VectorFrame {...props}>
      <defs>
        <radialGradient id={orb} cx="0.35" cy="0.3" r="0.72">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#003893" />
        </radialGradient>
        <linearGradient id={ring} x1="4" y1="10" x2="28" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={dot} x1="21" y1="6" x2="27" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#DC143C" />
        </linearGradient>
      </defs>

      <circle cx="16" cy="27.5" rx="9" ry="2" fill="#0F172A" fillOpacity="0.2" />
      <circle cx="16" cy="16" r="10.2" fill={`url(#${orb})`} stroke="#BFDBFE" strokeOpacity="0.5" strokeWidth="0.8" />
      <ellipse cx="16" cy="16" rx="4.6" ry="10" stroke="#DBEAFE" strokeOpacity="0.65" strokeWidth="1.1" />
      <path d="M6.3 16H25.7" stroke="#DBEAFE" strokeOpacity="0.65" strokeWidth="1.1" />
      <ellipse
        cx="16"
        cy="16"
        rx="13.2"
        ry="4.2"
        transform="rotate(-24 16 16)"
        stroke={`url(#${ring})`}
        strokeWidth="1.8"
      />
      <circle cx="24.2" cy="8.5" r="2.2" fill={`url(#${dot})`} stroke="#FFFFFF" strokeWidth="0.7" />
    </VectorFrame>
  );
}

export function Vector3DTrophy(props: Mini3DVectorProps) {
  const [cup, base, rim] = useSvgIds('cup', 'base', 'rim');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={cup} x1="8" y1="4" x2="24" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id={rim} x1="9" y1="4" x2="23" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={base} x1="9" y1="22" x2="23" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      {/* Handles */}
      <path d="M9.5 7.5H6.8C5.6 7.5 4.8 8.5 5 9.7C5.4 12.2 7 14 9.5 14.5" stroke="#D97706" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M22.5 7.5H25.2C26.4 7.5 27.2 8.5 27 9.7C26.6 12.2 25 14 22.5 14.5" stroke="#D97706" strokeWidth="2.1" strokeLinecap="round" />
      {/* Pedestal */}
      <rect x="14.2" y="18" width="3.6" height="5" fill="#B45309" />
      <rect x="9.5" y="23.5" width="13" height="4.5" rx="1.6" fill={`url(#${base})`} stroke="#60A5FA" strokeOpacity="0.4" strokeWidth="0.7" />
      <rect x="11" y="22" width="10" height="2.4" rx="1" fill="#F59E0B" />
      {/* Cup body */}
      <path d="M9 5.5H23V11.2C23 15.2 19.9 18.4 16 18.4C12.1 18.4 9 15.2 9 11.2V5.5Z" fill={`url(#${cup})`} />
      <ellipse cx="16" cy="5.5" rx="7" ry="1.8" fill={`url(#${rim})`} stroke="#FEF9C3" strokeWidth="0.6" />
      {/* Star highlight */}
      <path d="M16 8.5L17 10.6L19.3 10.9L17.6 12.5L18 14.8L16 13.7L14 14.8L14.4 12.5L12.7 10.9L15 10.6L16 8.5Z" fill="#FFFBEB" />
    </VectorFrame>
  );
}

export function Vector3DKeyboard(props: Mini3DVectorProps) {
  const [base, keyTop, accentKey] = useSvgIds('base', 'keytop', 'accent');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={base} x1="4" y1="10" x2="28" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={keyTop} x1="6" y1="7" x2="14" y2="15" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id={accentKey} x1="17" y1="14" x2="26" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>

      <rect x="3.5" y="10.2" width="25" height="16.5" rx="4" fill={`url(#${base})`} />
      <rect x="3.5" y="8" width="25" height="16.2" rx="4" fill="#475569" stroke="#94A3B8" strokeOpacity="0.5" strokeWidth="0.8" />
      {/* Keycap grid */}
      <rect x="6" y="10.2" width="5.6" height="5" rx="1.2" fill={`url(#${keyTop})`} />
      <rect x="13.2" y="10.2" width="5.6" height="5" rx="1.2" fill={`url(#${keyTop})`} />
      <rect x="20.4" y="10.2" width="5.6" height="5" rx="1.2" fill={`url(#${keyTop})`} />
      <rect x="6" y="16.8" width="9.5" height="5" rx="1.2" fill={`url(#${keyTop})`} />
      <rect x="17" y="16.8" width="9" height="5" rx="1.2" fill={`url(#${accentKey})`} />
    </VectorFrame>
  );
}

export function Vector3DSearchEmpty(props: Mini3DVectorProps) {
  const [card, lens, handle] = useSvgIds('card', 'lens', 'handle');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={card} x1="5" y1="4" x2="23" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <radialGradient id={lens} cx="0.35" cy="0.35" r="0.7">
          <stop offset="0%" stopColor="#DBEAFE" />
          <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.75" />
        </radialGradient>
        <linearGradient id={handle} x1="21" y1="20" x2="28" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DC143C" />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>
      </defs>

      <rect x="6.5" y="6" width="16.5" height="20.5" rx="3" fill="#64748B" fillOpacity="0.22" />
      <rect x="5" y="4" width="16.5" height="20.5" rx="3" fill={`url(#${card})`} stroke="#94A3B8" strokeOpacity="0.6" strokeWidth="0.8" />
      <path d="M8.2 9.5H17.5M8.2 13H15.2M8.2 16.5H13.5" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
      {/* 3D Magnifying Glass */}
      <path d="M22.5 21.5L27.6 26.6" stroke={`url(#${handle})`} strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="18.8" cy="17.8" r="5.6" fill={`url(#${lens})`} stroke="#1D4ED8" strokeWidth="2.1" />
      <path d="M16.2 15.6C17 14.7 18.2 14.3 19.4 14.4" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
    </VectorFrame>
  );
}

export function Vector3DAssistant(props: Mini3DVectorProps) {
  const [head, rim, visor, crest] = useSvgIds('head', 'rim', 'visor', 'crest');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={head} x1="6" y1="7" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="60%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#003893" />
        </linearGradient>
        <linearGradient id={rim} x1="6" y1="20" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={visor} x1="9" y1="13" x2="23" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id={crest} x1="14" y1="3" x2="18" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#DC143C" />
        </linearGradient>
      </defs>

      {/* Top antenna crest */}
      <path d="M16 4V7.5" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="4.2" r="2" fill={`url(#${crest})`} stroke="#FFFFFF" strokeWidth="0.6" />
      {/* Side ears */}
      <rect x="3" y="13" width="3" height="7" rx="1.4" fill="#F59E0B" />
      <rect x="26" y="13" width="3" height="7" rx="1.4" fill="#F59E0B" />
      {/* Head base & face */}
      <rect x="5.5" y="9" width="21" height="18.5" rx="6" fill={`url(#${rim})`} />
      <rect x="5.5" y="6.8" width="21" height="18.2" rx="6" fill={`url(#${head})`} stroke="#93C5FD" strokeOpacity="0.6" strokeWidth="0.8" />
      {/* Visor */}
      <rect x="8.5" y="12" width="15" height="7.5" rx="3.5" fill={`url(#${visor})`} />
      <circle cx="12.8" cy="15.7" r="1.45" fill="#34D399" />
      <circle cx="19.2" cy="15.7" r="1.45" fill="#34D399" />
    </VectorFrame>
  );
}

export function Vector3DCalendar(props: Mini3DVectorProps) {
  const [body, header, pin] = useSvgIds('body', 'header', 'pin');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={body} x1="5" y1="10" x2="27" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id={header} x1="5" y1="6" x2="27" y2="13" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#DC143C" />
        </linearGradient>
        <linearGradient id={pin} x1="10" y1="3" x2="22" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      <rect x="5" y="8" width="22" height="20" rx="4" fill="#334155" fillOpacity="0.3" />
      <rect x="5" y="6" width="22" height="19.5" rx="4" fill={`url(#${body})`} stroke="#94A3B8" strokeWidth="0.7" />
      <path d="M5 10C5 7.8 6.8 6 9 6H23C25.2 6 27 7.8 27 10V12.5H5V10Z" fill={`url(#${header})`} />
      {/* Rings */}
      <rect x="9.5" y="3.6" width="2.6" height="5" rx="1.3" fill={`url(#${pin})`} />
      <rect x="19.9" y="3.6" width="2.6" height="5" rx="1.3" fill={`url(#${pin})`} />
      {/* Calendar day dot highlight */}
      <rect x="8.8" y="15.2" width="3.5" height="3.2" rx="0.9" fill="#CBD5E1" />
      <rect x="14.2" y="15.2" width="3.5" height="3.2" rx="0.9" fill="#1D4ED8" />
      <rect x="19.6" y="15.2" width="3.5" height="3.2" rx="0.9" fill="#CBD5E1" />
      <rect x="8.8" y="20" width="3.5" height="3.2" rx="0.9" fill="#CBD5E1" />
      <rect x="14.2" y="20" width="3.5" height="3.2" rx="0.9" fill="#CBD5E1" />
    </VectorFrame>
  );
}

export function Vector3DFlame(props: Mini3DVectorProps) {
  const [outer, inner] = useSvgIds('outer', 'inner');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={outer} x1="16" y1="3" x2="16" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#DC143C" />
        </linearGradient>
        <linearGradient id={inner} x1="16" y1="12" x2="16" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
      </defs>

      <ellipse cx="16" cy="27.8" rx="7" ry="1.8" fill="#9F1239" fillOpacity="0.28" />
      <path
        d="M16.8 3.5C17.2 8.2 22.8 10.6 24.4 16C25.8 20.8 22.4 26.8 16 26.8C9.8 26.8 6.6 21.8 7.8 16.5C8.5 13.5 10.5 11.4 11.5 9.8C11.8 12.2 13 13 13.8 13C13.6 9.6 14.5 6.3 16.8 3.5Z"
        fill={`url(#${outer})`}
        stroke="#FDE68A"
        strokeOpacity="0.6"
        strokeWidth="0.7"
      />
      <path
        d="M16.2 13.5C18.8 15.8 20.2 18.2 19.6 21.2C19.1 23.6 17.5 25 15.8 25C13.8 25 12.2 23.2 12.5 20.6C12.8 18.1 14.8 16.4 16.2 13.5Z"
        fill={`url(#${inner})`}
      />
    </VectorFrame>
  );
}

export function Vector3DThumbUp({
  active = false,
  ...props
}: Mini3DVectorProps & { active?: boolean }) {
  const [hand, cuff] = useSvgIds('hand', 'cuff');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={hand} x1="11" y1="5" x2="27" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={active ? '#6EE7B7' : '#E2E8F0'} />
          <stop offset="55%" stopColor={active ? '#10B981' : '#94A3B8'} />
          <stop offset="100%" stopColor={active ? '#047857' : '#475569'} />
        </linearGradient>
        <linearGradient id={cuff} x1="5" y1="13" x2="11" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={active ? '#059669' : '#64748B'} />
          <stop offset="100%" stopColor={active ? '#064E3B' : '#334155'} />
        </linearGradient>
      </defs>

      <rect x="4.5" y="13.8" width="5.8" height="12.5" rx="2" fill={`url(#${cuff})`} />
      <path
        d="M11.5 13.8L15.4 6.2C16.1 4.9 18 4.8 18.9 6C19.4 6.7 19.5 7.6 19.2 8.4L17.9 12.2H24.6C26.2 12.2 27.4 13.7 27 15.3L25.1 23.6C24.8 25 23.5 26 22 26H12.5C11.9 26 11.5 25.6 11.5 25V13.8Z"
        fill={`url(#${hand})`}
        stroke={active ? '#A7F3D0' : '#F1F5F9'}
        strokeOpacity="0.6"
        strokeWidth="0.7"
      />
    </VectorFrame>
  );
}

export function Vector3DThumbDown({
  active = false,
  ...props
}: Mini3DVectorProps & { active?: boolean }) {
  const [hand, cuff] = useSvgIds('hand', 'cuff');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={hand} x1="11" y1="8" x2="27" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={active ? '#FDA4AF' : '#E2E8F0'} />
          <stop offset="55%" stopColor={active ? '#DC143C' : '#94A3B8'} />
          <stop offset="100%" stopColor={active ? '#881337' : '#475569'} />
        </linearGradient>
        <linearGradient id={cuff} x1="5" y1="6" x2="11" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={active ? '#9F1239' : '#64748B'} />
          <stop offset="100%" stopColor={active ? '#4C0519' : '#334155'} />
        </linearGradient>
      </defs>

      <rect x="4.5" y="5.8" width="5.8" height="12.5" rx="2" fill={`url(#${cuff})`} />
      <path
        d="M11.5 18.2L15.4 25.8C16.1 27.1 18 27.2 18.9 26C19.4 25.3 19.5 24.4 19.2 23.6L17.9 19.8H24.6C26.2 19.8 27.4 18.3 27 16.7L25.1 8.4C24.8 7 23.5 6 22 6H12.5C11.9 6 11.5 6.4 11.5 7V18.2Z"
        fill={`url(#${hand})`}
        stroke={active ? '#FECDD3' : '#F1F5F9'}
        strokeOpacity="0.6"
        strokeWidth="0.7"
      />
    </VectorFrame>
  );
}

export function Vector3DMail(props: Mini3DVectorProps) {
  const [env, flap, seal] = useSvgIds('env', 'flap', 'seal');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={env} x1="4" y1="8" x2="28" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id={flap} x1="4" y1="8" x2="28" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={seal} x1="13" y1="14" x2="19" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#DC143C" />
        </linearGradient>
      </defs>

      <rect x="3.5" y="9.5" width="25" height="17" rx="3.2" fill="#0F172A" fillOpacity="0.22" />
      <rect x="3.5" y="7.5" width="25" height="17" rx="3.2" fill={`url(#${env})`} stroke="#94A3B8" strokeWidth="0.7" />
      <path d="M4.2 8.2L16 17.2L27.8 8.2" fill={`url(#${flap})`} />
      <circle cx="16" cy="17.2" r="3" fill={`url(#${seal})`} stroke="#FFFFFF" strokeWidth="0.75" />
    </VectorFrame>
  );
}

export function Vector3DShieldCheck(props: Mini3DVectorProps) {
  const [shield, rim] = useSvgIds('shield', 'rim');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={shield} x1="6" y1="4" x2="26" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="55%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#003893" />
        </linearGradient>
        <linearGradient id={rim} x1="6" y1="16" x2="26" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      <path
        d="M16 5.5L26 9.3V16.8C26 22.6 21.7 27.1 16 29C10.3 27.1 6 22.6 6 16.8V9.3L16 5.5Z"
        fill={`url(#${rim})`}
      />
      <path
        d="M16 3.5L26 7.3V14.8C26 20.6 21.7 25.1 16 27C10.3 25.1 6 20.6 6 14.8V7.3L16 3.5Z"
        fill={`url(#${shield})`}
        stroke="#93C5FD"
        strokeOpacity="0.6"
        strokeWidth="0.8"
      />
      <path
        d="M11.6 15.2L14.5 18.1L20.8 11.8"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </VectorFrame>
  );
}

export function Vector3DRubricScale(props: Mini3DVectorProps) {
  const [bar1, bar2, bar3] = useSvgIds('b1', 'b2', 'b3');

  return (
    <VectorFrame {...props}>
      <defs>
        <linearGradient id={bar1} x1="5" y1="15" x2="10" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={bar2} x1="13" y1="9" x2="19" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id={bar3} x1="21" y1="5" x2="27" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#DC143C" />
        </linearGradient>
      </defs>

      <rect x="4" y="25.5" width="24" height="2.6" rx="1.3" fill="#334155" />
      <rect x="5.5" y="15.5" width="5.2" height="10.2" rx="1.6" fill={`url(#${bar1})`} />
      <rect x="13.4" y="9.8" width="5.2" height="15.9" rx="1.6" fill={`url(#${bar2})`} />
      <rect x="21.3" y="5.2" width="5.2" height="20.5" rx="1.6" fill={`url(#${bar3})`} />
    </VectorFrame>
  );
}
