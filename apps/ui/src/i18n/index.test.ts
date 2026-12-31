import { describe, it, expect, vi, beforeEach } from 'vitest';
import i18n from 'i18next';
import en from './locales/en.json';
import ro from './locales/ro.json';
import { SUPPORTED_LANGS, langFromPath, startI18n, switchLanguage, twinPath } from './index';

beforeEach(() => {
  vi.unstubAllGlobals();
});

describe('i18n', () => {
  it('exports SUPPORTED_LANGS', () => {
    expect(SUPPORTED_LANGS).toEqual(['en', 'ro']);
  });

  it('reads the language from the address and clears the legacy key', async () => {
    const removeItem = vi.fn();
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: vi.fn(), removeItem });
    window.history.replaceState(null, '', '/ro/courses');

    await startI18n();

    expect(i18n.language).toBe('ro');
    expect(document.documentElement.lang).toBe('ro');
    expect(i18n.t('common.retry')).toBe(ro.common.retry);
    // A visit fetches its own language only
    expect(i18n.hasResourceBundle('en', 'translation')).toBe(false);
    expect(removeItem).toHaveBeenCalledWith('cyberstars.lang');
    window.history.replaceState(null, '', '/');
  });

  it('stays in English on an English address, whatever was picked before', async () => {
    vi.stubGlobal('localStorage', {
      getItem: () => 'ro',
      setItem: vi.fn(),
      removeItem: vi.fn(),
    });

    await startI18n();

    expect(i18n.language).toBe('en');
    expect(i18n.t('common.retry')).toBe(en.common.retry);
    expect(i18n.hasResourceBundle('ro', 'translation')).toBe(false);
  });

  it('still starts when localStorage is unavailable', async () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('private mode');
      },
      setItem: vi.fn(),
      removeItem: () => {
        throw new Error('private mode');
      },
    });

    await startI18n();

    expect(i18n.language).toBe('en');
  });
});

describe('language addresses', () => {
  it('tells the language from the address', () => {
    expect(langFromPath('/')).toBe('en');
    expect(langFromPath('/ro')).toBe('ro');
    expect(langFromPath('/ro/lesson/python/print')).toBe('ro');
    expect(langFromPath('/robots')).toBe('en');
  });

  it('finds the same page in the other language', () => {
    expect(twinPath('/courses', 'ro')).toBe('/ro/courses');
    expect(twinPath('/', 'ro')).toBe('/ro');
    expect(twinPath('/ro/courses', 'en')).toBe('/courses');
    expect(twinPath('/ro', 'en')).toBe('/');
    expect(twinPath('/ro/courses', 'ro')).toBe('/ro/courses');
    expect(twinPath('/courses', 'en')).toBe('/courses');
  });

  it('remembers the picked language and moves to the twin address', () => {
    const assign = vi.fn();
    const setItem = vi.fn();
    vi.stubGlobal('localStorage', { setItem });
    vi.stubGlobal('location', { pathname: '/courses', search: '?open=c', hash: '', assign });

    expect(switchLanguage('ro')).toBe(true);

    expect(setItem).toHaveBeenCalledWith('cyberstars.lang.v2', 'ro');
    expect(assign).toHaveBeenCalledWith('/ro/courses?open=c');
  });

  it('stays put when the address already has that language', () => {
    const assign = vi.fn();
    vi.stubGlobal('location', { pathname: '/ro/courses', search: '', hash: '', assign });

    expect(switchLanguage('ro')).toBe(false);

    expect(assign).not.toHaveBeenCalled();
  });
});
