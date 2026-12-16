import { useId, type ReactNode } from 'react';
import type { TeammateKey } from './team';

// A teammate's portrait: one flat drawing each, on a faint wash of their own
// colour, so the chat and the team card read as different people at a glance. Drawn on a 64 by 64 grid: the head's middle at (32, 30), the eyes
// on line 31, the shoulders from line 47.

interface Look {
  wash: string;
  skin: string;
  shade: string;
  brows: string;
  shirt: string;
  mouth?: string;
  /** Hair behind the head (long hair, an afro) */
  back?: ReactNode;
  /** Hair, glasses and the like in front of it */
  front?: ReactNode;
  smile?: boolean;
}

const LOOKS: Record<TeammateKey, Look> = {
  maya: {
    wash: '#8B5CF6',
    skin: '#8D5524',
    shade: '#6E3F18',
    brows: '#1F1410',
    shirt: '#1E293B',
    back: (
      <g fill="#1F1410">
        <circle cx="32" cy="24" r="17" />
        <circle cx="18" cy="30" r="7" />
        <circle cx="46" cy="30" r="7" />
      </g>
    ),
    front: (
      <>
        <path
          d="M19 27 C20 19 26 16 32 16 C38 16 44 19 45 27 C41 22 37 21 32 21 C27 21 23 22 19 27 Z"
          fill="#1F1410"
        />
        <circle cx="20" cy="36" r="1.4" fill="#F5C518" />
        <circle cx="44" cy="36" r="1.4" fill="#F5C518" />
      </>
    ),
  },
  oliver: {
    wash: '#3B82F6',
    skin: '#F3D2B3',
    shade: '#D9A98A',
    brows: '#9A4518',
    shirt: '#475569',
    front: (
      <>
        <path
          d="M20 28 C19 17 26 13 32 13 C39 13 45 17 44 28 C42 22 37 20 32 20 C27 20 22 22 20 28 Z"
          fill="#B5541E"
        />
        <path
          d="M20 31 C20 41 25 46 32 46 C39 46 44 41 44 31 C42 37 38 40 32 40 C26 40 22 37 20 31 Z"
          fill="#B5541E"
        />
        <g fill="none" stroke="#1F2937" strokeWidth="1.3">
          <circle cx="27" cy="31" r="4.2" />
          <circle cx="37" cy="31" r="4.2" />
          <path d="M31.2 31 L32.8 31" />
        </g>
      </>
    ),
  },
  camille: {
    wash: '#EC4899',
    skin: '#F5D0B5',
    shade: '#DDAF90',
    brows: '#151515',
    shirt: '#111827',
    mouth: '#B4235A',
    back: (
      <path
        d="M17 30 C16 17 23 12 32 12 C41 12 48 17 47 30 L47 42 C44 43 42 42 41 40 L23 40 C22 42 20 43 17 42 Z"
        fill="#151515"
      />
    ),
    front: <path d="M20 25 C20 17 25 14 32 14 C39 14 44 17 44 25 Z" fill="#151515" />,
  },
  lukas: {
    wash: '#14B8A6',
    skin: '#EAC09A',
    shade: '#CF9F78',
    brows: '#A7863E',
    shirt: '#334155',
    front: (
      <>
        <path
          d="M20 27 C18 16 27 11 35 13 C41 14 45 19 44 27 C41 21 34 19 27 21 C24 22 21 24 20 27 Z"
          fill="#E3C16F"
        />
        <path d="M18 31 C18 14 46 14 46 31" fill="none" stroke="#111827" strokeWidth="2.2" />
        <rect x="15.5" y="27" width="5" height="9" rx="2" fill="#111827" />
        <path
          d="M18 36 Q20 42 26.5 41"
          fill="none"
          stroke="#111827"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="27.3" cy="41" r="1.3" fill="#111827" />
      </>
    ),
  },
  sofia: {
    wash: '#F97316',
    skin: '#D9A27C',
    shade: '#BC8460',
    brows: '#3B2418',
    shirt: '#0EA5E9',
    back: (
      <path
        d="M17 30 C16 16 24 12 32 12 C40 12 48 16 47 30 C48 40 50 48 46 54 L18 54 C14 48 16 40 17 30 Z"
        fill="#5B3A29"
      />
    ),
    front: (
      <path
        d="M20 28 C20 18 26 14 32 14 C39 14 44 18 44 28 C41 21 36 18 33 18 C29 20 24 23 20 28 Z"
        fill="#5B3A29"
      />
    ),
  },
  diego: {
    wash: '#22C55E',
    skin: '#C68642',
    shade: '#A56A2E',
    brows: '#2B1B12',
    shirt: '#F59E0B',
    smile: true,
    front: (
      <g fill="#2B1B12">
        <path d="M20 27 C19 17 26 13 32 13 C39 13 45 17 44 27 C41 21 36 19 32 19 C27 19 23 21 20 27 Z" />
        <circle cx="22" cy="19.5" r="4" />
        <circle cx="27" cy="15.5" r="4.5" />
        <circle cx="33" cy="14" r="4.5" />
        <circle cx="39" cy="16" r="4.5" />
        <circle cx="43" cy="21" r="3.8" />
      </g>
    ),
  },
  ines: {
    wash: '#EAB308',
    skin: '#E8B98F',
    shade: '#C99468',
    brows: '#2A1A12',
    shirt: '#7C3AED',
    back: (
      <>
        <circle cx="32" cy="11" r="6.5" fill="#2A1A12" />
        <path d="M18 31 C17 18 24 13 32 13 C40 13 47 18 46 31 L45 36 L19 36 Z" fill="#2A1A12" />
      </>
    ),
    front: (
      <>
        <path
          d="M20 27 C20 18 26 15 32 15 C38 15 44 18 44 27 C40 21 36 20 32 20 C28 20 24 21 20 27 Z"
          fill="#2A1A12"
        />
        <path d="M20 23 Q32 13 44 23" fill="none" stroke="#FB923C" strokeWidth="2.6" />
      </>
    ),
  },
  omar: {
    wash: '#F43F5E',
    skin: '#B9794A',
    shade: '#945B34',
    brows: '#15100D',
    shirt: '#0F766E',
    front: (
      <>
        <path
          d="M20 27 C19 17 25 14 32 14 C39 14 45 17 44 27 C43 23 41 21 38 21 L26 21 C23 21 21 23 20 27 Z"
          fill="#15100D"
        />
        <path
          d="M26.5 37.5 C28 35.6 36 35.6 37.5 37.5 C36.5 37 34 36.9 32 36.9 C30 36.9 27.5 37 26.5 37.5 Z"
          fill="#15100D"
        />
      </>
    ),
  },
};

export function TeamFace({ teammate, size = 32 }: { teammate: TeammateKey; size?: number }) {
  const clip = useId();
  const look = LOOKS[teammate];
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 64"
      width={size}
      height={size}
      data-face={teammate}
      className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface2)]"
    >
      <clipPath id={clip}>
        <circle cx="32" cy="32" r="32" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <circle cx="32" cy="32" r="32" fill={look.wash} fillOpacity="0.28" />
        {look.back}
        <path d="M8 64 C8 52 18 47 32 47 C46 47 56 52 56 64 Z" fill={look.shirt} />
        <rect x="27" y="38" width="10" height="11" fill={look.shade} />
        <circle cx="20" cy="31" r="3" fill={look.skin} />
        <circle cx="44" cy="31" r="3" fill={look.skin} />
        <ellipse cx="32" cy="30" rx="12" ry="14" fill={look.skin} />
        <g fill="#1F1410">
          <circle cx="27" cy="31" r="1.6" />
          <circle cx="37" cy="31" r="1.6" />
        </g>
        <path
          d="M24.5 27.3 L29.5 27 M34.5 27 L39.5 27.3"
          stroke={look.brows}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M32 32 Q33.6 35 31.5 35.5"
          fill="none"
          stroke={look.shade}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {look.front}
        {look.smile ? (
          <path d="M27 37 Q32 43 37 37 Z" fill="#FFFFFF" stroke="#6B3A1E" strokeWidth="1" />
        ) : (
          <path
            d="M28.5 38 Q32 40.5 35.5 38"
            fill="none"
            stroke={look.mouth ?? '#7A3E2E'}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        )}
      </g>
    </svg>
  );
}
