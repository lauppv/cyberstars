Serena a terminat prima versiune a romanului ei scurt, Paznicul: șase capitole, câte un fișier text pentru fiecare. Înainte ca volumul să fie tipărit, editorul i-a trimis o listă de schimbări: un cuprins, notițele pe care și le-a lăsat găsite, fără spații duble, mai puțini „Deodata” și un nume nou pentru personajul principal. Serena scrie frumos, dar urăște corecturile mici și lente. Tu le vei face în terminal.

**Cu ce pornești.** Șase fișiere în `~/roman`, de la `capitol-01.txt` la `capitol-06.txt`. Primul rând al fiecărui capitol e titlul lui.

**Ce faci.**

- `cuprins.txt` în `roman`: cele șase titluri, în ordine
- cele șase capitole, schimbate: fără spații duble și cu numele nou
- `~/paznicul.txt`: toată cartea într-un singur fișier

Câteva cuvinte pe care le vei întâlni:

| Cuvântul            | Ce înseamnă                                                         |
| ------------------- | ------------------------------------------------------------------- |
| ciornă              | o primă versiune a unui text, înainte să fie gata                   |
| editor              | omul care citește o carte înainte să fie tipărită și cere schimbări |
| cuprins             | lista cu titlurile capitolelor de la începutul unei cărți           |
| marginea cuvântului | locul unde un cuvânt începe sau se termină                          |

**Cum lucrezi.** Faci totul în terminalul din dreapta, pas cu pas. Bifează un pas când ai răspunsul lui sau când fișierele arată cum cere el. Când toți pașii sunt gata, apasă **Rulează testele**: ele verifică fișierele din acest terminal. Dacă trec, ai terminat proiectul.

Terminalul pornește din nou de la primele fișiere de fiecare dată când deschizi pagina sau apeși Resetează. Așa că fă pașii dintr-o dată, iar după o resetare fă din nou pașii de dinainte (fiecare e o comandă sau două).

## Cât de lung e

Câte cuvinte are fiecare capitol și toată cartea? O singură comandă îți poate spune ambele.

## Cuprinsul

Salvează cele șase titluri, în ordine, în `cuprins.txt` din `roman`: doar titlurile, fără nume de fișiere în jurul lor.

## Notițe uitate

Cât a scris, Serena a marcat ce mai avea de făcut cu `[TODO: ...]`. Găsește-le pe toate, cu fișierul și numărul rândului, ca să i le trimiți: părțile acelea le va scrie ea.

## Spații duble

Două spații unul după altul arată ca o gaură pe o pagină tipărită. Găsește rândurile care le au. Apoi schimbă fiecare grup de spații într-un singur spațiu, în toate cele șase fișiere deodată, și verifică dacă niciun capitol nu mai are două spații unul lângă altul.

## Prea brusc

Editorul spune că „Deodata” e folosit mult prea des. În câte rânduri din fiecare capitol apare? Și de câte ori apare în toată cartea? Nu sunt aceeași întrebare. Serena va rescrie cele mai multe dintre ele, așa că spune-i ce capitole le au.

## Un nume nou

Editorul vrea ca personajul principal, Ion, să se numească Petru. Înainte să schimbi ceva, uită-te la fiecare cuvânt care începe cu `Ion` și de câte ori apare fiecare: nu toate sunt el.

Încearcă schimbarea pe un capitol fără să schimbi fișierul și vezi ce poate merge prost. Apoi schimbă-i numele în toate cele șase fișiere, și doar numele lui.

Un lucru nou: într-un model pentru `sed`, `\b` se potrivește cu marginea unui cuvânt.

## Cartea

Pune cele șase capitole împreună, în ordine, în `~/paznicul.txt`. Numără-i rândurile și cuvintele: spațiile duble nu erau cuvinte, iar numele nou e un singur cuvânt, ca cel vechi. Cartea e gata pentru ultima citire a Serenei.
