import type { ReactNode } from 'react';

// The look of deploy/maintenance.html, which a reload during a deploy gets
// instead of the app: same sky, orbit and type, so both read as one page.
// Change one, change the other
const SKY = 'radial-gradient(ellipse at 50% 50%, #1b2025 0%, #101419 55%, #000 100%)';
const TYPE = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

export interface NoticeText {
  title: string;
  body: string;
}

// A screen over everything, in both languages whatever the page's, English then
// Romanian, as nginx's page. Its texts are handed over and not read from the
// locales: a page loads one language's, and this shows up when files can't be
// fetched. `waiting` turns the orbit's spinner
export function BilingualNotice({
  texts,
  waiting,
  children,
}: {
  texts: { en: NoticeText; ro: NoticeText };
  waiting: boolean;
  children?: ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-[130] flex items-center justify-center overflow-hidden p-6 text-center"
      style={{ background: SKY, fontFamily: TYPE }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="notice-title"
        lang="en"
        className="max-w-[460px]"
      >
        {waiting && (
          <div
            aria-hidden="true"
            className="mx-auto mb-7 h-[88px] w-[88px] rounded-full border-2 border-[rgba(123,173,219,0.25)] border-t-[var(--accent)] animate-[spin_1.1s_linear_infinite] motion-reduce:animate-none"
          />
        )}
        <h1
          id="notice-title"
          className="m-0 mb-3 text-[1.5rem] font-bold tracking-[0.2px] text-[#e7e7ef]"
        >
          {texts.en.title}
        </h1>
        <p className="m-0 leading-[1.6] text-[#9a9ab0]">{texts.en.body}</p>
        <div lang="ro" className="mt-[22px] border-t border-[rgba(123,173,219,0.2)] pt-[18px]">
          <h2 className="m-0 mb-3 text-[1.15rem] font-bold tracking-[0.2px] text-[rgba(231,231,239,0.85)]">
            {texts.ro.title}
          </h2>
          <p className="m-0 leading-[1.6] text-[rgba(154,154,176,0.8)]">{texts.ro.body}</p>
        </div>
        {children}
      </div>
    </div>
  );
}
