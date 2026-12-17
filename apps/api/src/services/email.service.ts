import { Resend } from 'resend';
import { config } from '../config/index.js';

const client = config.resend.apiKey ? new Resend(config.resend.apiKey) : null;

// Without a Resend key (development) the email goes to the console: the code
// or the link it carries is all a developer needs from it
async function send(to: string, subject: string, html: string, dev: string): Promise<void> {
  if (!client) {
    console.log(`[DEV] Email to ${to} (${subject}): ${dev}`);
    return;
  }
  const { error } = await client.emails.send({ from: config.resend.from, to, subject, html });
  if (error) throw new Error(`Resend send failed: ${error.message}`);
}

export type EmailLang = 'en' | 'ro';

// The logo at the top of every email, as the site draws it: ">CyberStars_".
// Mail apps don't show SVG or gradient text, so it is bold text in Inter where the reader has it,
// the name fading from white into the accent a letter at a time, the prompt and the cursor a
// dimmer accent.
function fade(text: string, from: number[], to: number[]): string {
  return [...text]
    .map((letter, i) => {
      const t = i / (text.length - 1);
      const hex = from
        .map((c, k) =>
          Math.round(c + (to[k] - c) * t)
            .toString(16)
            .padStart(2, '0'),
        )
        .join('');
      return `<span style="color:#${hex}">${letter}</span>`;
    })
    .join('');
}

const LOGO = `
        <div style="margin:0 0 24px;font-family:Inter,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:22px;font-weight:bold;letter-spacing:-0.3px;white-space:nowrap">
          <span style="color:#5b7fa1">&gt;</span>${fade('CyberStars', [255, 255, 255], [123, 173, 219])}<span style="color:#5b7fa1">_</span>
        </div>`;

// A code in a card, the way both emails show it
function codeEmail(heading: string, body: string, code: string, footer: string): string {
  return `
      <div style="font-family:sans-serif;max-width:420px;margin:0 auto;padding:32px;background:#101419;color:#e6e8ea;border-radius:12px">${LOGO}
        <h2 style="margin:0 0 16px;color:#7baddb">${heading}</h2>
        <p style="margin:0 0 24px;color:#adb1b6">${body}</p>
        <div style="text-align:center;padding:20px;background:#1b2025;border-radius:8px;border:1px solid #7baddb33">
          <span style="font-size:32px;font-weight:bold;letter-spacing:8px;color:#fff">${code}</span>
        </div>
        <p style="margin:24px 0 0;font-size:13px;color:#666">${footer}</p>
      </div>
    `;
}

// Each email in the language of the page it was asked from
const RESET = {
  en: {
    subject: 'CyberStars: Password Reset Code',
    heading: 'Password Reset',
    body: 'Use the code below to reset your CyberStars password. It expires in 15 minutes.',
    footer: "If you didn't request this, ignore this email.",
  },
  ro: {
    subject: 'CyberStars: codul pentru resetarea parolei',
    heading: 'Resetarea parolei',
    body: 'Folosește codul de mai jos ca să-ți resetezi parola de CyberStars. Expiră în 15 minute.',
    footer: 'Dacă nu tu ai cerut asta, ignoră emailul.',
  },
};

const EMAIL_CHANGE = {
  en: {
    subject: 'CyberStars: Confirm Your New Email',
    heading: 'Confirm Your New Email',
    body: "Someone (hopefully you) asked to change a CyberStars account's email to this address. Enter the code below to confirm. It expires in 15 minutes.",
    footer: "If you didn't request this, ignore this email. Nothing will change.",
  },
  ro: {
    subject: 'CyberStars: confirmă noul email',
    heading: 'Confirmă noul email',
    body: 'Cineva (sperăm că tu) a cerut ca emailul unui cont CyberStars să devină această adresă. Scrie codul de mai jos ca să confirmi. Expiră în 15 minute.',
    footer: 'Dacă nu tu ai cerut asta, ignoră emailul. Nu se va schimba nimic.',
  },
};

export async function sendResetCode(
  to: string,
  code: string,
  lang: EmailLang = 'en',
): Promise<void> {
  const words = RESET[lang];
  await send(to, words.subject, codeEmail(words.heading, words.body, code, words.footer), code);
}

export async function sendEmailChangeCode(
  to: string,
  code: string,
  lang: EmailLang = 'en',
): Promise<void> {
  const words = EMAIL_CHANGE[lang];
  await send(to, words.subject, codeEmail(words.heading, words.body, code, words.footer), code);
}

// A button in a card, the way the confirmation email shows its link
function linkEmail(heading: string, body: string, button: string, link: string, footer: string) {
  return `
      <div style="font-family:sans-serif;max-width:420px;margin:0 auto;padding:32px;background:#101419;color:#e6e8ea;border-radius:12px">${LOGO}
        <h2 style="margin:0 0 16px;color:#7baddb">${heading}</h2>
        <p style="margin:0 0 24px;color:#adb1b6">${body}</p>
        <div style="text-align:center">
          <a href="${link}" style="display:inline-block;padding:12px 28px;background:#7baddb;color:#101419;font-weight:bold;text-decoration:none;border-radius:8px">${button}</a>
        </div>
        <p style="margin:24px 0 0;font-size:13px;color:#888;word-break:break-all">${link}</p>
        <p style="margin:16px 0 0;font-size:13px;color:#666">${footer}</p>
      </div>
    `;
}

const CONFIRM = {
  en: {
    subject: 'CyberStars: Confirm Your Email',
    heading: 'Confirm Your Email',
    body: 'Press the button to confirm this is the email of your CyberStars account. The link works for 24 hours.',
    button: 'Confirm my email',
    footer: "If you didn't make a CyberStars account, ignore this email.",
  },
  ro: {
    subject: 'CyberStars: confirmă-ți emailul',
    heading: 'Confirmă-ți emailul',
    body: 'Apasă butonul ca să confirmi că acesta e emailul contului tău de CyberStars. Linkul merge 24 de ore.',
    button: 'Confirm emailul',
    footer: 'Dacă nu ți-ai făcut cont pe CyberStars, ignoră emailul.',
  },
};

// The link opens the confirmation page on the site, in the language the email
// is written in. The site's address is the first allowed origin: the live site
// in production, Vite's in development
function confirmLink(token: string, lang: EmailLang): string {
  const site = config.allowedOrigins[0] ?? 'https://cyberstars.app';
  return `${site}${lang === 'ro' ? '/ro' : ''}/confirm-email?token=${token}`;
}

export async function sendConfirmLink(
  to: string,
  token: string,
  lang: EmailLang = 'en',
): Promise<void> {
  const words = CONFIRM[lang];
  const link = confirmLink(token, lang);
  await send(
    to,
    words.subject,
    linkEmail(words.heading, words.body, words.button, link, words.footer),
    link,
  );
}
