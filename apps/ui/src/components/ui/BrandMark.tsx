import { WORDMARK_BOX, WORDMARK_PATH, WORDMARK_RATIO } from './wordmark';

// The CyberStars logo: the accent star from favicon.svg and the wordmark beside it, in the
// text's colour. Size is the star's edge in px; the wordmark stands as tall. The wordmark's
// <title> names the logo, so a link around it reads "CyberStars".
export function BrandMark({ size = 24 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2 flex-shrink-0">
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
        <polygon
          points="32,4 39,24 60,24 43,37 49,58 32,46 15,58 21,37 4,24 25,24"
          fill="var(--accent)"
        />
      </svg>
      <svg width={size * WORDMARK_RATIO} height={size} viewBox={WORDMARK_BOX} role="img">
        <title>CyberStars</title>
        <path d={WORDMARK_PATH} fill="currentColor" fillRule="evenodd" />
      </svg>
    </span>
  );
}
