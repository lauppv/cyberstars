Nicio teorie nouă: proiectul ăsta folosește tot din primele trei părți. Tabele, selectorii din partea 3 și un script care citește date, decide, filtrează, sortează și comută clase. Îți construiești propria pagină pornind de la un folder gol: o tablă de lansări pentru rampele de rachete ale stației.

Proiectul ăsta e separat de site-ul stației. Când nu ești sigur cum să faci un pas, deschide din nou lecția din care vine.

## Fișierele tale

Folderul începe gol. Fă trei fișiere cu **New file**: `index.html`, `style.css` și `script.js`.

## Ce vei vedea

Echipa de lansare se uită la tabla asta toată ziua. Fă-o clară și fă-o să se țină singură la zi. O lansare poate fi `Scheduled` (planificată), `Scrubbed` (anulată pentru azi) sau `Launched` (lansată).

## Pașii

Construiește-o în ordinea asta:

1. **Scheletul.** O pagină în engleză, care poate arăta orice literă, numită **Launch Board** pe tab-ul ei și în singurul ei titlu cel mai mare.
2. **Tabelul.** Un tabel cu id-ul `launches`, cu un caption ales de tine. Rândul lui de antet, într-un `thead`, are **Rocket**, **Pad**, **Time** și **Status**. Fiecare e un antet care spune că e eticheta coloanei lui.
3. **Lansările.** Corpul tabelului are cel puțin cinci lansări, cu cel puțin una din fiecare stare: `Scheduled`, `Scrubbed` și `Launched`. O oră o scrii ca `09:15`. Fiecare celulă a unei lansări are clasa coloanei ei: `rocket`, `pad`, `time` și `status`.
4. **Linii și dungi.** În `style.css`, tabelul e lat cât coloana lui. Are linii simple între celule și dungi de zebră în corp.
5. **Mouse-ul.** Un rând se luminează când mouse-ul e deasupra lui, altfel decât orice alt rând.
6. **Stările.** Fiecare celulă de stare e îngroșată și nicio altă celulă nu e. Rândul unei lansări anulate e tăiat cu o linie.
7. **Ușor de citit.** Totul se citește ușor și nimic nu iese în lateral pe un telefon.
8. **Clase de stare.** Head-ul încarcă `script.js`, care așteaptă pagina. Îi dă fiecărui rând clasa stării lui, cu litere mici: `scheduled`, `scrubbed` sau `launched`.
9. **Rezumatul.** Un paragraf cu id-ul `summary` numără lansările după stare: `3 scheduled, 1 scrubbed, 1 launched`.
10. **Următoarea lansare.** Un paragraf cu id-ul `next-launch` numește cea mai devreme lansare planificată: `Next launch: Falcon at 09:15`. Când nu e niciuna, spune `No launch scheduled`.
11. **Un comutator.** Un buton cu id-ul `hide-scrubbed` spune **Hide scrubbed** și nu e apăsat pentru un cititor de ecran. Un click ascunde lansările anulate, cu clasa `hide-scrubbed` pe tabel. Apoi butonul spune **Show scrubbed** și e apăsat. Un al doilea click le aduce înapoi.

Ambele paragrafe urmează tabelul: schimbă o lansare în HTML și se schimbă și ele.

Rulează testele când vrei. Îți spun ce pași mai lipsesc.
