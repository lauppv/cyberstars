Nicio teorie nouă: proiectul ăsta folosește tot din primele șase părți. Grile care se potrivesc la orice lățime, media queries scrise întâi pentru telefon și un script care lucrează cu array-uri, obiecte, date și cronometre. Îți construiești propria pagină pornind de la un folder gol: pagina de stare a unui **rover**, o mașinuță care merge pe Marte.

Proiectul ăsta e separat de site-ul stației. Când nu ești sigur cum să faci un pas, deschide din nou lecția din care vine.

## Fișierele tale

Folderul începe gol. Fă trei fișiere cu **New file**: `index.html`, `style.css` și `script.js`.

## Ce vei vedea

Echipa roverului deschide pagina asta toată ziua: pe ecranul mare din camera de control și pe telefon, în drum spre casă. Pagina arată citirile roverului într-o grilă de carduri, un jurnal al zilei lângă ele, un ceas, de câte zile e roverul pe Marte și ce trebuie verificat. E clară la orice lățime.

## Pașii

Construiește-o în ordinea asta:

1. **Scheletul.** O pagină în engleză, care poate arăta orice literă și e făcută pentru lățimea unui telefon, cu o propoziție despre rover pentru motoarele de căutare. Se numește **Rover Status** pe tab-ul ei și în singurul ei titlu cel mai mare. Nu e sărit niciun nivel de titlu.
2. **Părțile.** Un header ține titlul cel mai mare și un paragraf cu id-ul `clock`. Mai ține un paragraf cu ziua aterizării într-un `span` cu id-ul `landing`, scrisă ca `2031-02-18`, și un `span` gol cu id-ul `days-on-mars`. Apoi un `main` cu clasa `layout` ține o secțiune cu clasa `readings` și un `aside` cu id-ul `log`. Jurnalul are un titlu, o listă cu ce a făcut roverul azi, un buton cu id-ul `refresh` și un paragraf cu id-ul `updated` care spune `Not updated yet`. După partea principală, o secțiune cu id-ul `checks` are un titlu și două paragrafe, cu id-urile `warnings` și `summary`. Un footer încheie pagina.
3. **Citirile.** Secțiunea cu citiri ține cel puțin patru citiri, fiecare un `article` cu clasa `reading`. Fiecare citire are numele într-un `h2` și numărul, de la 0 la 100, într-un `span` cu clasa `value`, urmat de unitatea lui. Citirea bateriei are id-ul `battery`. Fiecare citire are fundalul ei, cu numele și numărul la mijloc pe orizontală.
4. **O grilă pentru orice lățime.** Citirile ocupă câte coloane încap, fiecare lată de cel puțin 200 de pixeli, toate la fel de late, pe toată secțiunea, cu cel puțin 16 pixeli între ele.
5. **Întâi bateria.** Când citirile stau pe cel puțin două coloane, citirea bateriei e lată cât două. Când stau pe o singură coloană, pe un telefon, ocupă una, ca celelalte.
6. **Jurnalul lângă ele.** Pe un calculator, jurnalul stă în dreapta citirilor, lat între 250 și 350 de pixeli. Într-o fereastră de 700 de pixeli sau mai îngustă, trece sub ele. Pe un telefon, citirile stau una sub alta și nimic nu iese în lateral, la nicio lățime.
7. **Ce trebuie verificat.** Head-ul încarcă `script.js`, care așteaptă pagina. Face un array cu citirile, fiecare un obiect cu numele și numărul ei. `#warnings` spune `Check: `, apoi numele citirilor sub 20, în ordinea din pagină, cu o virgulă și un spațiu între ele. Când nu e niciuna sub 20, spune `All readings are fine`.
8. **Rezumatul.** `#summary` spune câte citiri sunt, apoi `readings, highest: `, numele citirii cu cel mai mare număr și numărul acela între paranteze: `5 readings, highest: Wheels (91)`.
9. **Ora misiunii.** `#clock` spune `Mission time: `, apoi ora, cu ore de la 00 la 23, minute și secunde, fiecare cu două cifre, ca `14:05:09`. Apare imediat ce se deschide pagina și merge mai departe în fiecare secundă.
10. **Zile pe Marte.** `#days-on-mars` spune câte zile întregi au trecut de la ziua aterizării, apoi ` days on Mars`. O zi care abia a început nu se numără încă.
11. **Reîmprospătare.** Un click pe `#refresh` face ca `#updated` să spună `Updated at `, apoi ora click-ului cum o scrie engleza americană, ca `2:05 PM`.

Testele îți încearcă `style.css` și `script.js` și pe pagini cu alte citiri și altă zi a aterizării. Paginile acelea au doar elementele, id-urile și clasele numite în pași. Așa că stilizează-ți pagina și găsește-i părțile după numele astea.

Rulează testele când vrei. Îți spun ce pași mai lipsesc.
