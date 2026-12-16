-- Five updates on what was launched since the last ones. Their day is the day
-- of the deploy (in Romania), so each shows its full time on the dashboard.
-- The last one in is the first one shown
INSERT INTO "updates" ("day", "icon", "color", "title_en", "title_ro", "text_en", "text_ro")
SELECT (now() AT TIME ZONE 'Europe/Bucharest')::date, v.* FROM (VALUES
  ('look', '#7baddb',
   'A calmer look',
   'Un aspect mai calm',
   'CyberStars is now graphite and soft blue, easier on the eyes when you study for longer.',
   'CyberStars e acum în grafit și albastru, mai odihnitor când înveți mai mult.'),
  ('planet', '#6C5CE7',
   'New questions in Laniakea',
   'Întrebări noi în Laniakea',
   'You now also type the answer or click the line that breaks the program. Your planets grow with every recap you pass.',
   'Acum scrii și tu răspunsul sau dai click pe linia care strică programul. Planetele tale cresc cu fiecare recapitulare trecută.'),
  ('project', '#3FB950',
   'Projects in Romanian',
   'Proiectele, în română',
   'All 40 projects can now be read in Romanian. Switch the language at any time and your code stays.',
   'Toate cele 40 de proiecte se pot citi acum în română. Poți schimba limba oricând, iar codul tău rămâne.'),
  ('challenge', '#3b82f6',
   '72 new challenges',
   '72 de provocări noi',
   'Python, Java, C, and Trees and Graphs now have 40 challenges each, from easy to hard.',
   'Python, Java, C și Arbori și grafuri au acum câte 40 de provocări, de la ușor la greu.'),
  ('terminal', '#FCC624',
   'A new Linux course',
   'Un curs nou de Linux',
   'The Linux course now has 87 lessons and one story: you get into a bank’s server and find out where its clients’ money goes. You also write scripts of your own.',
   'Cursul de Linux are acum 87 de lecții și o singură poveste: intri pe serverul unei bănci și afli unde ajung banii clienților. Scrii și scripturile tale.')
) AS v;
