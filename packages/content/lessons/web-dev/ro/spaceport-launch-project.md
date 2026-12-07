Nicio teorie nouă: proiectul ăsta folosește tot din primele cinci părți. Reperele, `display: flex` și `position` și un script care deschide un meniu și ascultă mai multe butoane deodată. Îți construiești propria pagină pornind de la un folder gol: pagina principală a unui **cosmodrom**, un loc de unde zboară rachete, care vinde excursii ca să vezi o lansare de rachetă.

Proiectul ăsta e separat de site-ul stației. Când nu ești sigur cum să faci un pas, deschide din nou lecția din care vine.

## Fișierele tale

Folderul începe gol. Fă trei fișiere cu **New file**: `index.html`, `style.css` și `script.js`.

## Ce vei vedea

Familiile deschid pagina asta ca să aleagă o excursie și să vadă o lansare cu ochii lor. Mulți o deschid pe telefon. Pagina e clară și pe un telefon, și pe un calculator: un header cu numele și un buton Menu, carduri pentru excursii și o cutie despre vizita ta.

## Pașii

Construiește-o în ordinea asta:

1. **Scheletul.** O pagină în engleză, care poate arăta orice literă și e făcută pentru lățimea unui telefon, cu o propoziție despre cosmodrom pentru motoarele de căutare. Se numește **Lyra Spaceport** pe tab-ul ei și în singurul ei titlu cel mai mare.
2. **Reperele.** Un header conține cel mai mare titlu, un buton cu id-ul `menu-button` pe care scrie **Menu** și un meniu: un `nav` cu id-ul `menu` și un nume pentru cititoarele de ecran. După header vine partea proprie a paginii, iar la sfârșit un footer cu adresa cosmodromului.
3. **Bara headerului.** Pe un calculator, headerul e un singur rând: numele în stânga, iar butonul Menu în dreapta de tot.
4. **Mereu sus.** Când pagina se derulează, headerul rămâne în partea de sus a ferestrei și nimic din ce se derulează pe sub el nu-l acoperă.
5. **Excursiile.** O secțiune cu id-ul `trips` are un titlu, o propoziție despre excursii și excursiile împreună, într-un `div` cu clasa `trip-list`. Fiecare excursie e un `article` cu clasa `trip`. Are numele într-un `h3`, prețul în euro, o propoziție sau două despre ce vede vizitatorul și un buton ca s-o alegi. Fă cel puțin trei excursii, de exemplu un loc în tribună, o lansare noaptea și un bilet pentru o familie.
6. **Unul lângă altul.** Pe un calculator, cel puțin trei excursii stau una lângă alta, cu spațiu între ele. Când pe un rând nu mai e loc, excursia următoare trece pe un rând nou, așa că pe un telefon stau una sub alta. Nimic nu iese în lateral.
7. **Cardurile.** Excursia cumpărată cel mai des spune **Best seller** într-un `span` cu clasa `badge`, în colțul din dreapta sus al cardului ei. Fiecare card are butonul jos, chiar și când textul lui e mai scurt decât textul celorlalte carduri.
8. **Vizita ta.** După secțiunea cu excursii, un `aside` are un paragraf cu id-ul `choice`, care spune `No trip chosen yet`, și o listă scurtă cu ce să iei cu tine. Pe un calculator, stă în dreapta excursiilor, lat între 200 și 400 de pixeli. Pe un telefon, trece sub ele.
9. **Meniul.** Head-ul încarcă `script.js`, care așteaptă pagina. Ține meniul ascuns până când cineva apasă butonul Menu. Atunci meniul se deschide imediat sub buton, peste pagină, cu linkurile unul sub altul: către excursii, către vizita ta și către footer. Butonul îi spune unui cititor de ecran dacă meniul e deschis. O a doua apăsare îl închide.
10. **Un link îl închide.** Când vizitatorul alege un link din meniu, meniul se închide și el.
11. **Alegerea unei excursii.** Butonul unei excursii îi dă cardului ei clasa `chosen`, care face cardul să iasă în evidență față de celelalte. E ales un singur card odată. Atunci paragraful `choice` spune `You chose: Night Launch`, cu numele din titlul excursiei. Merge pentru fiecare excursie, inclusiv pentru o excursie pe care o adaugi mai târziu în HTML.

Testele încearcă `style.css` și `script.js` ale tale și pe pagini cu alte excursii. Paginile alea au doar elementele, id-urile și clasele numite în pași. Așa că stilizează-ți pagina și găsește-i părțile după numele astea.

Rulează testele când vrei. Îți spun ce pași mai lipsesc.
