import { WORDMARK_BOX, WORDMARK_LETTERS, WORDMARK_PATH, WORDMARK_RATIO } from './wordmark';

// The CyberStars logo: the accent star from favicon.svg and the wordmark beside it, in the
// text's colour. Size is the star's height in px, and the letters stand as tall; the y's tail
// hangs below them and takes no room, so the logo centres on the letters. The wordmark's
// <title> names the logo, so a link around it reads "CyberStars".
export function BrandMark({ size = 24 }: { size?: number }) {
  const height = size / WORDMARK_LETTERS;
  return (
    <span className="flex items-start gap-2 flex-shrink-0" style={{ marginBottom: size - height }}>
      <svg width={(size * 57) / 55} height={size} viewBox="3.5 3.5 57 55" aria-hidden>
        <polygon
          points="32,4 39,24 60,24 43,37 49,58 32,46 15,58 21,37 4,24 25,24"
          fill="var(--accent)"
        />
      </svg>
      <svg width={height * WORDMARK_RATIO} height={height} viewBox={WORDMARK_BOX} role="img">
        <title>CyberStars</title>
        <path d={WORDMARK_PATH} fill="currentColor" fillRule="evenodd" />
      </svg>
    </span>
  );
}
