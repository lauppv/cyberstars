-- The Embedded Programming course opens (#765). Its day is the day of the
-- deploy (in Romania), so the update shows its full time on the dashboard
INSERT INTO "updates" ("day", "icon", "color", "title_en", "title_ro", "text_en", "text_ro")
VALUES (
  (now() AT TIME ZONE 'Europe/Bucharest')::date,
  'course',
  '#14B8A6',
  'A new course: Embedded Programming',
  'Un curs nou: Programare embedded',
  'You write C for a small chip and drive Dusty, a rover on Mars. 112 lessons, from its first light to a long drive alone. You should already know a little C.',
  'Scrii C pentru un cip mic și îl conduci pe Dusty, un rover pe Marte. 112 lecții, de la primul lui semn de viață până la un drum lung, singur. Ar trebui să știi deja puțin C.'
);
