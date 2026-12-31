import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

export const SUPPORTED_LANGS = ['en', 'ro'] as const;
export type Lang = (typeof SUPPORTED_LANGS)[number];

// Each language's texts are a file of their own, so a visit fetches one of them
const TEXTS = {
  en: () => import('./locales/en.json'),
  ro: () => import('./locales/ro.json'),
};

// Bumped from 'cyberstars.lang' so users with an older cached preference get
// reset to the EN default once; they can re-select RO from the topbar menu.
// The address decides the language now; this only remembers a visitor's own
// choice, so public/boot.js can send someone who picked Romanian to /ro.
const STORAGE_KEY = 'cyberstars.lang.v2';
const LEGACY_STORAGE_KEY = 'cyberstars.lang';

// Romanian pages live under /ro, English ones at the top level
export function langFromPath(pathname: string): Lang {
  return pathname === '/ro' || pathname.startsWith('/ro/') ? 'ro' : 'en';
}

// The same page in the other language: /ro/courses <-> /courses, /ro <-> /
export function twinPath(pathname: string, lang: Lang): string {
  const bare = langFromPath(pathname) === 'ro' ? pathname.slice(3) || '/' : pathname;
  if (lang === 'en') return bare;
  return bare === '/' ? '/ro' : `/ro${bare}`;
}

function initialLang(): Lang {
  try {
    localStorage.removeItem(LEGACY_STORAGE_KEY);
  } catch {
    // localStorage unavailable (private mode), nothing to clear
  }
  // The build's pre-render runs in Node, with no address to read
  return typeof window === 'undefined' ? 'en' : langFromPath(window.location.pathname);
}

// Fetches the texts and starts i18next on them. Nothing may render before it is
// done, or the page would show keys in place of its text. A visit needs only the
// language of its address; the pre-render and the tests draw pages in both
export async function startI18n(langs?: readonly Lang[]): Promise<void> {
  const lng = initialLang();
  // The page says which language it is in, for screen readers and browsers: an
  // app-only page arrives in the English shell even under /ro
  if (typeof document !== 'undefined') document.documentElement.lang = lng;
  const loaded = await Promise.all(
    (langs ?? [lng]).map(async (lang) => [lang, { translation: (await TEXTS[lang]()).default }]),
  );
  await i18n.use(initReactI18next).init({
    resources: Object.fromEntries(loaded),
    lng,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });
}

// A language switch in the UI: remembers the choice and moves the browser to the
// same page on the other language's address, which loads that language's texts.
// Says whether the page is being left
export function switchLanguage(lng: Lang): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    // ignore persistence failure
  }
  const { pathname, search, hash } = window.location;
  if (langFromPath(pathname) === lng) return false;
  window.location.assign(twinPath(pathname, lng) + search + hash);
  return true;
}
