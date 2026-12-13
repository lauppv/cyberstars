import { useState } from 'react';
import { useTranslation } from 'react-i18next';

// Ends the tour with its lesson left unfinished. If the server can't be
// reached it says so under the button, which can be pressed again.
export function SkipTourButton({ onSkip }: { onSkip: () => Promise<void> }) {
  const { t } = useTranslation();
  const [skipping, setSkipping] = useState(false);
  const [failed, setFailed] = useState(false);

  const skip = () => {
    setSkipping(true);
    setFailed(false);
    onSkip().catch(() => {
      setFailed(true);
      setSkipping(false);
    });
  };

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        data-track="tour-skip"
        onClick={skip}
        disabled={skipping}
        className="btn btn-secondary btn-sm"
      >
        {t('tour.skip')}
      </button>
      {failed && (
        <p
          role="alert"
          className="absolute top-full right-0 mt-1 mb-0 whitespace-nowrap text-[12px] text-[var(--error)]"
        >
          {t('tour.skipFailed')}
        </p>
      )}
    </div>
  );
}
