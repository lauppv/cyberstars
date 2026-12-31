import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { switchLanguage } from '../../i18n';

// Picking the other language reloads the page on its own address, so the
// choice is kept in this tab and the tour goes on from there. The welcome is
// kept too, so a reload or a trip back to the lesson doesn't bring it up again.
const LANGUAGE_KEY = 'cyberstars.tourLanguage';
const WELCOME_KEY = 'cyberstars.tourWelcome';

function stored(key: string): boolean {
  try {
    return sessionStorage.getItem(key) !== null;
  } catch {
    return false;
  }
}

function store(key: string, value: string) {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    // storage blocked: the tour asks again after a reload
  }
}

interface LessonTourProps {
  userName: string;
  // The lesson's tests passed, which ends the tour.
  completed: boolean;
  onFinish: () => void;
  // The button that skips the tour, in the top right corner over the first
  // cards. Once they're gone the lesson page shows it in its own bars, told
  // through onCardOpen.
  skip: ReactNode;
  onCardOpen: (open: boolean) => void;
}

// A new account's first lesson opens on a language choice and a word of
// welcome over the dimmed page. Then the lesson is theirs to explore, until
// its tests pass and the last card lets them out.
export function LessonTour({ userName, completed, onFinish, skip, onCardOpen }: LessonTourProps) {
  const { t } = useTranslation();
  const [languagePicked, setLanguagePicked] = useState(() => stored(LANGUAGE_KEY));
  const [welcomed, setWelcomed] = useState(() => stored(WELCOME_KEY));

  const card = completed ? 'done' : !languagePicked ? 'language' : !welcomed ? 'welcome' : null;
  const open = card !== null;
  useEffect(() => onCardOpen(open), [open, onCardOpen]);
  if (!card) return null;

  const pickLanguage = (lang: 'ro' | 'en') => {
    store(LANGUAGE_KEY, lang);
    // In the other language the page is left, and the tour goes on after the
    // reload: a welcome shown until then would be in the old one
    if (!switchLanguage(lang)) setLanguagePicked(true);
  };
  const begin = () => {
    setWelcomed(true);
    store(WELCOME_KEY, '1');
  };

  return createPortal(
    <>
      {card !== 'done' && <div className="fixed top-3 right-3 z-[95]">{skip}</div>}
      <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 overlay">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lesson-tour-title"
          className="w-[min(360px,100%)] p-6 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg2)] shadow-[0_8px_32px_#0008]"
        >
          <h2 id="lesson-tour-title" className="text-[16px] font-semibold text-[var(--text)] mb-2">
            {t(`tour.${card}.title`, { name: userName })}
          </h2>
          <p className="text-[14px] leading-relaxed text-[var(--text2)]">
            {t(`tour.${card}.body`)}
          </p>
          {card === 'language' ? (
            <div className="flex gap-2 mt-5">
              <TourButton onClick={() => pickLanguage('ro')} wide>
                {t('tour.language.ro')}
              </TourButton>
              <TourButton onClick={() => pickLanguage('en')} wide>
                {t('tour.language.en')}
              </TourButton>
            </div>
          ) : (
            <div className="flex justify-end mt-5">
              <TourButton onClick={card === 'done' ? onFinish : begin}>
                {t(card === 'done' ? 'tour.finish' : 'tour.start')}
              </TourButton>
            </div>
          )}
        </div>
      </div>
    </>,
    document.body,
  );
}

function TourButton({
  onClick,
  wide,
  children,
}: {
  onClick: () => void;
  wide?: boolean;
  children: string;
}) {
  return (
    <button type="button" onClick={onClick} className={`btn btn-primary ${wide ? 'flex-1' : ''}`}>
      {children}
    </button>
  );
}
