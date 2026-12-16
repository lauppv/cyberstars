-- The dashboard's updates, written from the admin page instead of the code
CREATE TABLE "updates" (
    "id" SERIAL NOT NULL,
    "day" DATE NOT NULL,
    "icon" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "title_en" TEXT NOT NULL,
    "title_ro" TEXT NOT NULL,
    "text_en" TEXT NOT NULL,
    "text_ro" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "updates_pkey" PRIMARY KEY ("id")
);

-- The four that were written in the code, oldest first
INSERT INTO "updates" ("day", "icon", "color", "title_en", "title_ro", "text_en", "text_ro") VALUES
  ('2026-12-06', 'tutor', '#7baddb',
   'Copy code from the Tutor',
   'Copiezi codul de la Tutor',
   'Every piece of code in a Tutor answer now has a copy button in its top right corner. One click and it’s ready to paste in your editor.',
   'Fiecare bucată de cod dintr-un răspuns al Tutorului are acum un buton de copiere în colțul din dreapta sus. Un click și e gata de pus în editor.'),
  ('2026-12-06', 'search', '#3b82f6',
   'Search in Messages',
   'Căutare în Mesaje',
   E'You can now search your conversations by name. Start typing at the top of the list and only the people who match stay in it.\n\nCapital letters and accents don’t matter: stefan finds Ștefan.',
   E'Acum îți poți căuta conversațiile după nume. Începe să scrii deasupra listei și rămân în ea doar persoanele care se potrivesc.\n\nLiterele mari și diacriticele nu contează: stefan îl găsește pe Ștefan.'),
  ('2026-12-08', 'project', '#3FB950',
   'Projects saved on your account',
   'Proiectele, salvate în cont',
   E'The code of your Python, C and Java projects is now kept on your account, not only on this device. A project can take days, so you can start it on one computer and finish it on another.\n\nIt saves every few minutes while you work, and once more when you leave the page.',
   E'Codul proiectelor tale de Python, C și Java e păstrat acum în cont, nu doar pe dispozitivul ăsta. Un proiect poate dura câteva zile, așa că îl poți începe pe un calculator și termina pe altul.\n\nSe salvează la câteva minute cât lucrezi și încă o dată când ieși din pagină.'),
  ('2026-12-08', 'web', '#EC4899',
   'Web Development in Romanian',
   'Web Development în română',
   E'The whole Web Development course can now be read in Romanian: all 9 parts and every lesson. Switch the site to Romanian and the lessons follow.\n\nThe code stays the same in both languages, so you can switch at any time and keep what you wrote.',
   E'Tot cursul de Web Development se poate citi acum în română: toate cele 9 părți și fiecare lecție. Treci site-ul pe română și lecțiile vin după el.\n\nCodul rămâne același în ambele limbi, așa că poți schimba limba oricând și păstrezi ce ai scris.');
