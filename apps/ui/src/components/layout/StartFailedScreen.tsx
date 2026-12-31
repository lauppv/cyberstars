import { BilingualNotice } from './BilingualNotice';

const TEXTS = {
  en: {
    title: "The page couldn't be loaded",
    body: 'A part of CyberStars did not arrive. Check your internet connection, then reload the page.',
  },
  ro: {
    title: 'Pagina nu s-a putut încărca',
    body: 'O parte din CyberStars nu a ajuns la tine. Verifică-ți conexiunea la internet, apoi reîncarcă pagina.',
  },
};

// In place of the app when its texts can't be fetched, so nothing else can be drawn
export function StartFailedScreen() {
  return (
    <BilingualNotice texts={TEXTS} waiting={false}>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-7 px-4 py-2 rounded-[var(--radius-sm)] border border-[rgba(123,173,219,0.4)] bg-transparent text-[14px] font-semibold text-[#e7e7ef] cursor-pointer hover:bg-[rgba(123,173,219,0.15)] transition"
      >
        Reload · <span lang="ro">Reîncarcă</span>
      </button>
    </BilingualNotice>
  );
}
