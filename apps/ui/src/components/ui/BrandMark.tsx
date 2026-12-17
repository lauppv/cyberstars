import { useId } from 'react';
import {
  WORDMARK_BOX,
  WORDMARK_CURSOR,
  WORDMARK_LETTERS,
  WORDMARK_NAME,
  WORDMARK_NAME_X,
  WORDMARK_PROMPT,
  WORDMARK_RATIO,
} from './wordmark';

// The CyberStars logo: the wordmark alone, a terminal's ">CyberStars_": the name fades from the
// text's colour into the accent, the prompt and the cursor are a softer accent. The star stands
// alone where a small mark is wanted (the favicon), as freeCodeCamp's flame does. Its size is
// --mark, the height of the tallest letters (C and S); the y's tail and the cursor hang below
// them and take no room, so the logo centres on the letters. A className sets --mark per width
// (`[--mark:14px] sm:[--mark:24px]`), else it is 24px. Its <title> names the logo, so a link
// around it reads "CyberStars".
export function BrandMark({ className = '[--mark:24px]' }: { className?: string }) {
  // Two logos can share a page (the landing's header and footer), each with its own fade
  const fade = useId();
  const height = `calc(var(--mark) / ${WORDMARK_LETTERS})`;
  return (
    <svg
      className={`flex-shrink-0 ${className}`}
      style={{
        width: `calc(${height} * ${WORDMARK_RATIO})`,
        height,
        marginBottom: `calc(var(--mark) - ${height})`,
      }}
      viewBox={WORDMARK_BOX}
      role="img"
    >
      <title>CyberStars</title>
      <defs>
        <linearGradient
          id={fade}
          gradientUnits="userSpaceOnUse"
          x1={WORDMARK_NAME_X[0]}
          x2={WORDMARK_NAME_X[1]}
          y1="0"
          y2="0"
        >
          <stop offset="0" stopColor="currentColor" />
          <stop offset="1" style={{ stopColor: 'var(--accent)' }} />
        </linearGradient>
      </defs>
      <g fill="var(--accent)" opacity="0.7">
        <path d={WORDMARK_PROMPT} />
        <path d={WORDMARK_CURSOR} />
      </g>
      <path d={WORDMARK_NAME} fill={`url(#${fade})`} />
    </svg>
  );
}
