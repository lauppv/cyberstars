O firmă mică are trei aplicații web: un magazin, un blog și o unealtă pentru facturi. În noaptea asta, baza lor de date se mută pe un server nou, `db.internal`. Serverul nou folosește și un port nou, 6432 în loc de 5432. Iar vechiul server de cache va fi oprit pentru totdeauna. Matei, care a scris aplicațiile, e în concediu. Fiecare aplicație își citește setările din fișiere text simple, așa că vei face schimbarea de mână, cu grijă, fără să strici altceva.

**Cu ce pornești.** Totul e în `~/aplicatii`: câte un dosar pentru fiecare aplicație, cu fișierele ei de setări într-un dosar `config`, și un fișier cu notițe.

Câteva cuvinte pe care le vei întâlni:

| Cuvântul         | Ce înseamnă                                                                           |
| ---------------- | ------------------------------------------------------------------------------------- |
| fișier de setări | un fișier de configurare. Aici, fiecare fișier al cărui nume se termină cu `.conf`    |
| setare           | un rând dintr-un fișier de setări, scris `nume=valoare`, ca `db_port=5432`            |
| server           | calculatorul cu care vorbește o aplicație, numit aici ca `db-old.lan`                 |
| port             | un număr care spune cu ce program de pe un server să vorbești                         |
| backup           | o copie a fișierelor de dinainte, ca să te poți întoarce dacă ceva merge prost        |
| comentariu       | un rând care începe cu `#`: aplicațiile îl sar, dar oamenii îl pot citi în continuare |

**Cum lucrezi.** Faci totul în terminalul din dreapta, pas cu pas. Bifează un pas când fișierele arată cum cere el. Când toți pașii sunt gata, apasă **Rulează testele**: ele verifică fișierele din acest terminal. Dacă trec, ai terminat proiectul.

Terminalul pornește din nou de la primele fișiere de fiecare dată când deschizi pagina sau apeși Resetează. Așa că fă pașii dintr-o dată, iar după o resetare fă din nou pașii de dinainte (fiecare e o comandă sau două).

`grep -r` și `find` scriu fișierele în ordinea în care le ține dosarul lor, care nu e mereu de la A la Z. Așa că rândurile tale pot veni în altă ordine decât aici.

## Harta fișierelor de setări

Găsește fiecare fișier de setări din `~/aplicatii`. Câte sunt și câte are fiecare aplicație? Uită-te în câteva dintre ele: fiecare rând e o setare.

## Găsește serverul vechi

Găsește fiecare rând din `aplicatii` care conține `db-old.lan`, vechiul server de baze de date, cu fișierul și numărul rândului lui.

Apoi hotărăște care dintre aceste rânduri sunt setări care trebuie schimbate. O notiță despre ceva din trecut rămâne cum e.

## Întâi un backup

Înainte să schimbi vreun fișier, copiază tot dosarul `aplicatii` în `aplicatii-backup`. Dacă în noaptea asta ceva merge prost, o singură comandă duce firma înapoi la cum era.

## Încearcă schimbarea fără s-o faci

Arată cum ar arăta unul dintre fișierele `db.conf` cu `db-old.lan` schimbat în `db.internal`, dar nu schimba fișierul. Apoi verifică dacă fișierul însuși spune tot `db-old.lan`.

## Mută-te pe serverul nou

Acum fă schimbarea de-adevăratelea, în toate fișierele de setări deodată, și în niciun alt fișier. Ai grijă la două lucruri:

- într-un model, un `.` înseamnă orice caracter, așa că fă-l să se potrivească doar cu un punct adevărat
- un rând poate avea numele serverului de două ori, iar amândouă trebuie schimbate

Apoi caută din nou `db-old.lan` în tot dosarul `aplicatii`: doar notița ar trebui să-l mai aibă.

Un lucru nou: `sed` își poate scrie rezultatul înapoi în fișierul pe care l-a citit, în loc să-l afișeze. `sed --help` îți spune cum.

## Portul nou

Baza de date se mută pe portul `6432`. Găsește întâi fiecare `5432` din `aplicatii`: nu toate sunt portul bazei de date. Schimbă doar setările `db_port`, în fiecare fișier de setări, și lasă orice alt `5432` cum e. Apoi caută ambele numere ca să verifici.

Un lucru nou: o comandă `sed` poate lucra doar pe rândurile care se potrivesc cu un model, scris între bare oblice în fața ei.

## Oprește cache-ul

Vechiul server de cache dispare mâine. Găsește setările `cache_server` și oprește-le fără să le ștergi: pune `# ` (un diez și un spațiu) la începutul fiecăreia. Rândul devine atunci un comentariu, iar Matei poate vedea în continuare ce a fost acolo. Doar o setare de la începutul unui rând are voie să se schimbe.

## Verifică munca

Compară fișierele de setări ale unei aplicații de acum cu cele din backup. Apoi numără de câte ori apare numele serverului vechi în fiecare fișier de setări din backup: numerele trebuie să dea împreună câte setări ai schimbat.

La final, lasă-i lui Matei un fișier, `aplicatii/SCHIMBARI.txt`, care spune ce ai făcut, câte un rând pentru fiecare schimbare.
