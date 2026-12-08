// What's new on CyberStars, written by hand for the dashboard's Updates card.
// An update shows for 7 days from its date, newest first. Add one at the top
// with today's date; an old one can stay, it just stops showing. The text is
// split into paragraphs on a blank line.
import { FolderCode, Globe, Search, type LucideIcon } from 'lucide-react';
import { TutorFace } from '../components/tutor/TutorFace';

export interface Update {
  // YYYY-MM-DD, the day it goes up
  date: string;
  // Its mark on the dashboard: an icon on a tile of this colour
  icon: LucideIcon;
  color: string;
  title: { en: string; ro: string };
  text: { en: string; ro: string };
}

export const UPDATES: readonly Update[] = [
  {
    date: '2026-12-08',
    icon: Globe,
    color: '#EC4899',
    title: {
      en: 'Web Development in Romanian',
      ro: 'Web Development în română',
    },
    text: {
      en: 'The whole Web Development course can now be read in Romanian: all 9 parts and every lesson. Switch the site to Romanian and the lessons follow.\n\nThe code stays the same in both languages, so you can switch at any time and keep what you wrote.',
      ro: 'Tot cursul de Web Development se poate citi acum în română: toate cele 9 părți și fiecare lecție. Treci site-ul pe română și lecțiile vin după el.\n\nCodul rămâne același în ambele limbi, așa că poți schimba limba oricând și păstrezi ce ai scris.',
    },
  },
  {
    date: '2026-12-08',
    icon: FolderCode,
    color: '#3FB950',
    title: {
      en: 'Projects saved on your account',
      ro: 'Proiectele, salvate în cont',
    },
    text: {
      en: 'The code of your Python, C and Java projects is now kept on your account, not only on this device. A project can take days, so you can start it on one computer and finish it on another.\n\nIt saves every few minutes while you work, and once more when you leave the page.',
      ro: 'Codul proiectelor tale de Python, C și Java e păstrat acum în cont, nu doar pe dispozitivul ăsta. Un proiect poate dura câteva zile, așa că îl poți începe pe un calculator și termina pe altul.\n\nSe salvează la câteva minute cât lucrezi și încă o dată când ieși din pagină.',
    },
  },
  {
    date: '2026-12-06',
    icon: Search,
    color: '#3b82f6',
    title: {
      en: 'Search in Messages',
      ro: 'Căutare în Mesaje',
    },
    text: {
      en: 'You can now search your conversations by name. Start typing at the top of the list and only the people who match stay in it.\n\nCapital letters and accents don’t matter: stefan finds Ștefan.',
      ro: 'Acum îți poți căuta conversațiile după nume. Începe să scrii deasupra listei și rămân în ea doar persoanele care se potrivesc.\n\nLiterele mari și diacriticele nu contează: stefan îl găsește pe Ștefan.',
    },
  },
  {
    date: '2026-12-06',
    icon: TutorFace,
    color: '#6C5CE7',
    title: {
      en: 'Copy code from the Tutor',
      ro: 'Copiezi codul de la Tutor',
    },
    text: {
      en: 'Every piece of code in a Tutor answer now has a copy button in its top right corner. One click and it’s ready to paste in your editor.',
      ro: 'Fiecare bucată de cod dintr-un răspuns al Tutorului are acum un buton de copiere în colțul din dreapta sus. Un click și e gata de pus în editor.',
    },
  },
];

const WEEK_MS = 7 * 86400000;

// The updates still in their 7 days, newest first
export function recentUpdates(now: Date = new Date()): Update[] {
  return UPDATES.filter((u) => {
    const [y, m, d] = u.date.split('-').map(Number);
    const start = new Date(y, m - 1, d).getTime();
    return now.getTime() >= start && now.getTime() < start + WEEK_MS;
  }).sort((a, b) => b.date.localeCompare(a.date));
}
