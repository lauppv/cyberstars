# Provocări practice {#practical-challenges}

Aceste provocări, pe care le faci în ritmul tău, te vor ajuta să pui în practică abilitățile și conceptele pe care le înveți în acest ghid. Fiecare provocare pornește de la cea dinainte și include exemple de cod terminat, ca să-ți poți verifica munca.

## Provocările {#the-challenges}

### Provocarea 1 {#challenge-1}

Provocarea asta recapitulează: [Introducere în HTML](html-introduction.md), [Structura fișierelor](file-structure.md), [Codul schelet](skeleton-code.md) și [Elemente HTML de bază pentru text](basic-html-text-elements.md).

Descarcă: [Versiunea terminată](https://htmlandcssguidebook.com/challenge-files/challenge-1.zip)

În timp ce lucrezi, nu uita să-ți salvezi des fișierul și să-l verifici în browser, ca să vezi cum se afișează totul.

1. Creează un **folder rădăcină** nou pentru acest site și numește-l *practical-challenge-site.* Vei folosi acest folder ca rădăcină a proiectului, pe măsură ce vom adăuga lucruri la el de-a lungul acestor provocări

2. În interiorul folderului, creează un fișier HTML nou și dă-i numele potrivit pentru **pagina principală** a unui site.

3. În noul fișier al paginii principale, adaugă tot **codul schelet** standard obligatoriu, nu uita să **indentezi** corect, ca să se vadă care elemente sunt în interiorul căror elemente.

4. Pentru elementul `title`, folosește `The Design of the 1960s`.

5. Acum, pentru restul muncii, hai să ne mutăm în interiorul elementului `body`. Ține minte, elementul `body` e cel care ține tot conținutul care apare pe pagina web pentru utilizatori.

6. Mai întâi, hai să adăugăm un element `h1`, care să fie titlul principal al paginii. În interiorul elementului scrie `The Design of the 1960s,` exact cum ai făcut mai sus, în elementul `title`.

7. Apoi, adaugă un **paragraf** cu textul următor:

   > The nineteen-sixties were a vibrant time in the world of design in which increasing internationalism and experimentation flourished. This website pays tribute to some of the great designers and landmark design moments of that pivotal and unforgettable decade.

8. În paragraful pe care tocmai l-ai adăugat, vrem ca utilizatorul să știe că perioada e **importantă**, așa că pune cuvântul *nineteen-sixties* în elementul HTML potrivit pentru a arăta importanța.

9. Hai să dăm și puțin **accent** cuvintelor *internationalism* și *experimentalism*, punându-le în elementul HTML potrivit.

10. Sub paragraf, adaugă un **titlu** nou, care să marcheze o subsecțiune a paginii. Titlul trebuie să fie de nivelul potrivit, ca să arate că este o **subsecțiune directă a lui `h1`**, care descrie pagina de deasupra. Textul titlului trebuie să fie `Significant Designers.`

11. Sub titlul pe care tocmai l-ai adăugat, creează o **listă neordonată** (inclusiv cu **imbricarea** arătată) cu numele următoare:

    > - Paul Rand
    > - Muriel Cooper
    > - Ikko Tanaka
    > - The
    >   - Ray Eames
    >   - Charles Eames
    > - Saul Bass
    > - Margaret Calvert
    > - Yusaku Kamekura
    > - Herb Lubalin
    > - Shigeo Fukuda
    > - Milton Glaser
    > - Massimo Vignelli

12. După lista neordonată, adaugă încă un **titlu**, la același nivel în ierarhie ca titlul secțiunii de dinainte, și folosește textul `Top Typefaces of 1960s Style.`

13. După acest titlu vom folosi o altă listă, dar, fiindcă lista e un clasament, hai să facem din ea o **listă ordonată.** Iată elementele pe care trebuie să le pui:

    > 1. Avant Garde
    > 2. Cooper Black
    > 3. Futura
    > 4. Helvetica
    > 5. Univers
    > 6. Eurostile
    > 7. Impact
    > 8. Sabon
    > 9. Bauhaus
    > 10. Baby Teeth

14. La final, după lista de fonturi, hai să adăugăm o mențiune care arată cine a creat site-ul. În **elementul potrivit pentru text mai puțin important** adaugă textul `Website by Your Name.`

15. Felicitări! Ai terminat provocarea! Acum descarcă [versiunea terminată](https://htmlandcssguidebook.com/challenge-files/challenge-1.zip) și compară-ți munca cu ea, verificând că:
    1. Toate elementele HTML sunt deschise și închise în locurile potrivite
    2. Ai folosit spațierea și literele mari corect.
    3. Elementele tale sunt indentate corect, ca să se vadă care elemente sunt copiii altor elemente.

### Provocarea 2 {#challenge-2}

Provocarea asta recapitulează: [Elemente semantice](semantic-elements.md), [Div-uri și span-uri](divs-spans.md) și [Poze](images.md).

Descarcă: [Fișierele de pornire](https://htmlandcssguidebook.com/challenge-files/challenge-1.zip) \| [Versiunea terminată](https://htmlandcssguidebook.com/challenge-files/challenge-2.zip)

În timp ce lucrezi, nu uita să-ți salvezi des fișierul și să-l verifici în browser, ca să vezi cum se afișează totul.

1. Provocarea asta pornește de la cea dinainte, așa că, pentru început, deschide fișierul `index.html` de data trecută. Dacă n-ai terminat provocarea dinainte sau n-ai avut timp să faci corecturile, poți descărca fișierele de pornire de mai sus, care conțin o versiune terminată a ultimei provocări, și poți lucra pe ele.
2. Acum că avem conținutul de bază al paginii, pe care l-am adăugat în Provocarea 1, hai să dăm mai mult înțeles paginii, folosind elementele semantice HTML5. Vom începe prin a pune tot conținutul din elementul `body`, *în afară de* `small` de la finalul paginii, în elementul potrivit pentru **conținutul principal al unei pagini**. Ai grijă să-ți actualizezi indentarea, ca să se vadă noua relație părinte/copil dintre elemente.
3. În interiorul elementului pe care tocmai l-ai adăugat, găsește `h2` care spune „Significant Designers” și lista neordonată cu numele designerilor. Pune și titlul, și lista în elementul care înseamnă **un grup de conținut legat de aceeași temă**.
4. Acum folosește încă o dată același element pe care l-ai folosit la Pasul 3, ca să pui în el `h2` care spune „Top Typefaces of 1960s Style”, împreună cu lista neordonată de fonturi.
5. Acum hai să ne îndreptăm atenția spre elementul `small` de la final, care conține mențiunea „written by”. Pune acel element în elementul semantic care se referă la **informații despre creatorul sau crearea unei pagini sau a unui articol**.
6. Acum pagina noastră are elemente semantice pentru conținutul principal și pentru mențiunea creatorului, dar îi lipsește ceva care să prezinte site-ul. Deasupra elementului pentru conținutul principal, pe care l-ai adăugat la Pasul 2, imediat după tagul de deschidere `body`, adaugă elementul semantic pentru **conținutul introductiv al unei pagini sau al unui articol**.
7. În interiorul elementului pe care tocmai l-ai adăugat, hai să punem un text care să joace rolul de logo al site-ului. Fiindcă nu există un element făcut special pentru logouri, adaugă **un element block fără înțeles** și scrie în el textul: `The History of Design`, care va fi numele site-ului nostru în ansamblu.
8. Hai să facem site-ul mai interesant vizual, adăugând o poză. Dar mai întâi avem nevoie de un loc în care să punem fișierul pozei. Am putea s-o punem direct în folderul rădăcină, dar dacă ținem pozele împreună cu toate paginile, mai târziu s-ar putea să ajungem la o organizare proastă. În schimb, direct **în folderul rădăcină, creează un folder nou numit `images`.**
9. [Descarcă acest fișier cu o poză](https://htmlandcssguidebook.com/challenge-files/rockroll.jpg) și pune-l în noul tău folder images.
10. Acum, înapoi în fișierul `index.html`, direct sub `h1` și deasupra paragrafului, **adaugă HTML-ul care include poza în pagină.**
    1. Nu uita să pui atributul obligatoriu pentru utilizatorii care nu pot vedea poza. Folosește textul: `Rock and Roll Poster`.
    2. Ai grijă să salvezi și să-ți verifici pagina în browser, ca să te asiguri că poza apare.
11. Felicitări! Încă o provocare terminată! Acum descarcă [versiunea terminată](https://htmlandcssguidebook.com/challenge-files/challenge-2.zip) și compară-ți munca cu ea, verificând că:
    1. Elementele noi se potrivesc cu ce ai tu și sunt în aceleași locuri.
    2. Elementele tale sunt indentate corect, ca să se vadă care elemente sunt copiii altor elemente.
    3. Toate elementele sunt închise corect.

### Provocarea 3 {#challenge-3}

Provocarea asta recapitulează: [Introducere în CSS](introduction-to-css.md), [Selectori CSS](css-selectors.md), [Unități de mărime des folosite](common-size-units.md), [Definirea culorilor în CSS](css-color-definitions.md), [Proprietăți tipografice](typographic-properties.md) și [ID-uri și clase](ids-classes.md).

Descarcă: [Fișierele de pornire](https://htmlandcssguidebook.com/challenge-files/challenge-2.zip) \| [Versiunea terminată](https://htmlandcssguidebook.com/challenge-files/challenge-3.zip)

În timp ce lucrezi, nu uita să-ți salvezi des fișierul și să-l verifici în browser, ca să vezi cum se afișează totul.

1. Provocarea asta pornește de la provocările dinainte, așa că, pentru început, deschide fișierul `index.html` de data trecută. Dacă n-ai terminat provocarea dinainte sau n-ai avut timp să faci corecturile, poți descărca fișierele de pornire de mai sus, care conțin o versiune terminată a ultimei provocări, și poți lucra pe ele.
2. Până acum am folosit doar HTML ca să adăugăm conținut pe site, dar arată foarte simplu, așa că hai să începem să adăugăm puțin stil. Primul lucru pe care trebuie să-l facem este să **adăugăm un fișier CSS numit `style.css` direct în folderul rădăcină** al site-ului.
3. Dar fișierul nostru HTML încă nu știe de fișierul CSS. În `head`-ul lui `index.html`, **adaugă codul necesar ca să-i spui browserului să folosească fișierul CSS** pe care tocmai l-ai creat.
4. Unul dintre lucrurile principale care decid cum arată și cum se simte un design este fontul, așa că hai să începem prin a alege un font pentru tot textul paginii. În fișierul CSS, **selectează elementul HTML care conține toate celelalte elemente HTML și aplică-i această listă de fonturi:** `Georgia, Times, "Times New Roman", serif`. Dacă selectezi așa elementul părinte cel mai de sus, fontul ar trebui să fie folosit de toate elementele din pagină.
5. Acum, spațiul dintre rândurile textului pare prea strâns. Hai să rezolvăm asta, **punând spațiul dintre rânduri la `1.5`**. (Observă că nu avem nevoie de o unitate pentru această măsură.)
6. Ca să dăm puțină varietate site-ului, în CSS **selectează `h1`, `h2` și `h3`** (încă nu există niciun h3 în pagină, dar s-ar putea să adăugăm în viitor) și **aplică această listă de fonturi:** `Arial, "Helvetica Neue", Helvetica, sans-serif`.
   1. Care e cel mai eficient mod în care poți scrie CSS-ul ca să aplici această listă de fonturi titlurilor de mai sus?
   2. Observă că, fiindcă asta se aplică unor elemente anume din elementul pe care l-ai folosit la Pasul 4, fontul înlocuiește fonturile Georgia pentru aceste titluri.
7. Dacă tot stilizăm titlurile, hai să le mai adăugăm niște stiluri, pentru un pic de savoare. Celor trei titluri pe care le-ai folosit la pasul anterior dă-le **culoarea textului** `#AE053E`.
8. Ca titlul paginii să iasă cu adevărat în evidență, fă următoarele **doar pentru** `h1`:
   1. Fă textul **numai cu litere mari** folosind CSS.
   2. Fă fontul cu **grosime normală** în loc de bold, cum e implicit.
   3. Adaugă `.1rem` de **spațiu în plus între toate literele**.
9. Ca pagina să aibă un pic mai mult impact, hai să **mărim titlurile** la valorile următoare:
   1. Fă elementele `h1` de `3.5rem`.
   2. Fă elementele `h2` de `2rem`.
   3. Fă elementele `h3` de `1.5rem`.
10. La final, fiindcă primul paragraf din pagină explică despre ce e site-ul, hai să-i dăm un aspect special. Fiindcă vrem să aplicăm aceste stiluri doar acestui paragraf și nu tuturor paragrafelor pe care le-am putea adăuga în viitor, nu-l putem selecta prin elementul `p`. Așa că, în schimb, fă următoarele:
    1. În fișierul HTML, **adaugă o clasă** `site-intro`.
    2. Înapoi în CSS, selectează clasa pe care tocmai ai adăugat-o și **pune mărimea fontului la** `1.25rem`.
11. Gata! Acum descarcă [versiunea terminată](https://htmlandcssguidebook.com/challenge-files/challenge-3.zip) și compară-ți munca cu ea, verificând că:
    1. CSS-ul tău e formatat corect, cu indentare și spațiere corecte și cu proprietățile în ordine alfabetică.
    2. Ai selectat diferitele titluri în cel mai eficient mod posibil.
    3. Clasa pe care ai adăugat-o în HTML e scrisă corect.

### Provocarea 4 {#challenge-4}

Provocarea asta recapitulează: [Stilizarea listelor](styling-lists.md), [Proprietatea display](the-display-property.md) și [Modelul cutiei](the-box-model.md).

Descarcă: [Fișierele de pornire](https://htmlandcssguidebook.com/challenge-files/challenge-3.zip) \| [Versiunea terminată](https://htmlandcssguidebook.com/challenge-files/challenge-4.zip)

În timp ce lucrezi, nu uita să-ți salvezi des fișierul și să-l verifici în browser, ca să vezi cum se afișează totul.

1. Provocarea asta pornește de la provocările dinainte, așa că, pentru început, deschide fișierele de data trecută. Dacă n-ai terminat provocarea dinainte sau n-ai avut timp să faci corecturile, poți descărca fișierele de pornire de mai sus, care conțin o versiune terminată a ultimei provocări, și poți lucra pe ele.

2. Acum, tot conținutul se întinde pe toată lățimea paginii, aproape fără spațiu la margini, iar în browserele late rândurile de text pot deveni prea lungi ca să le citești comod. Ca să rezolvi asta, în CSS fă ca elementul `main` să **nu devină niciodată mai lat** de `38rem`.

3. E mai bine, dar acum conținutul stă în partea stângă a paginii în browserele mai late de `38rem`. Ca să rezolvi asta, **folosește margin ca să centrezi pe orizontală elementul `main` în spațiul disponibil**.

4. Acum că formatarea arată mai bine, hai să fim atenți la câteva detalii. Secțiunea *Significant Designers* a paginii are o listă neordonată care arată cam simplu. Folosește CSS ca să faci **toate listele neordonate să arate un pătrat în loc de un disc negru** ca marcaj al elementelor de listă.

5. Arată bine, dar lista imbricată n-ar trebui să aibă același marcaj ca lista părinte. **Fă ca marcajul listelor neordonate imbricate să fie un cerc gol**.

6. Tot pe aceeași temă, ca să ne distrăm, hai să **schimbăm listele *ordonate* ca să folosească numere cu un zero în față**, în loc de stilul obișnuit cu o singură cifră.

7. Pe măsură ce pagina noastră prinde contur, observ că unele titluri tot arată cam simplu. Ca să rezolvăm asta, hai să facem următoarele schimbări tuturor elementelor `h2`:
   1. Dă-le un **border dedesubt, o linie continuă groasă de `5px` și de aceeași culoare ca textul**.
   2. Adaugă `.5rem` de **spațiu între partea de jos a textului și border**.
   3. Adaugă următorul spațiu **între element și conținutul din jur:** `4rem` de spațiu sus, deloc spațiu în părți și `2rem` de spațiu jos.

8. În sfârșit, hai să începem să ne pregătim pentru momentul în care vom adăuga pagini noi pe site. Mai exact, în `index.html`, hai să adăugăm o listă de elemente care să fie meniul principal de navigare al site-ului, făcând următoarele:
   1. În interiorul elementului `header` al paginii, imediat după `div`-ul cu numele site-ului, **adaugă elementul semantic potrivit pentru meniul de navigare al paginii**.

   2. În interiorul elementului pe care tocmai l-ai adăugat, scrie o **listă neordonată care conține elementele următoare** (deocamdată doar textul; le vom face linkuri într-o provocare viitoare):

      > - Home
      > - About
      > - Contact

   3. Listei întregi **adaugă-i clasa `site-nav-list`**, ca s-o putem ținti în CSS și s-o stilizăm altfel decât celelalte liste neordonate.

9. Lista de navigare pe care tocmai am adăugat-o conține informațiile potrivite, dar nu arată cum se așteaptă utilizatorii să arate un meniu de navigare. Ca să rezolvi asta, întoarce-te în fișierul CSS și fă următoarele:
   1. Schimbă **proprietatea display a elementelor de listă, ca să stea unul lângă altul**. Ține minte, vrei să schimbi doar elementele de listă din această listă de navigare, așa că va trebui să ai grijă să scrii un **selector CSS care țintește doar elementele de listă din lista neordonată „site-nav-list”**.
   2. Chiar pe lista „site-nav-list” există un spațiu implicit în interiorul elementului, în partea stângă. **Elimină spațiul implicit din listă**.

10. Asta a fost tot pentru provocarea asta! Acum descarcă [versiunea terminată](https://htmlandcssguidebook.com/challenge-files/challenge-4.zip) și compară-ți munca cu ea, verificând că:
    1. Ai folosit selectorii corecți pentru tot ce ai adăugat în CSS.
    2. Ai ales corect între proprietățile margin și padding peste tot unde ai schimbat spațierea.
    3. Ai folosit forma prescurtată pentru margin și padding unde s-a putut.
    4. Toate proprietățile CSS sunt frumos ordonate alfabetic în blocurile selectorilor.
    5. Ai adăugat elementul semantic corect în HTML.

### Provocarea 5 {#challenge-5}

Provocarea asta recapitulează: [Stilizarea listelor](links.md) și [Proprietatea display](link-states.md).

Descarcă: [Fișierele de pornire](https://htmlandcssguidebook.com/challenge-files/challenge-4.zip) \| [Versiunea terminată](https://htmlandcssguidebook.com/challenge-files/challenge-5.zip)

În timp ce lucrezi, nu uita să-ți salvezi des fișierul și să-l verifici în browser, ca să vezi cum se afișează totul.

1. Provocarea asta pornește de la provocările dinainte, așa că, pentru început, deschide fișierele de data trecută. Sau poți descărca fișierele de pornire de mai sus, care conțin o versiune terminată a ultimei provocări, și poți lucra pe ele.

2. Până acum, site-ul nostru e foarte închis în sine. Hai să ne lărgim puțin orizonturile, adăugând niște linkuri. În paragraful introductiv din `index.html`, **fă din cuvintele „landmark design moments” un link** către acest articol: `https://www.printmag.com/post/vintage-graphic-design-ads-1960s`. Ai grijă să testezi linkul în browser, ca să te asiguri că merge corect.

3. Acum hai să facem niște linkuri *în interiorul* propriului nostru site. Mai întâi va trebui să creăm cel puțin încă o pagină:
   1. În folderul rădăcină **creează un folder nou numit:** `designers`.

   2. **Creează un fișier HTML nou** în folderul *designers* și numește-l `ikko-tanaka.html`.

   3. În noul fișier HTML, **adaugă tot codul schelet obligatoriu**, iar pentru elementul `title` folosește: `Ikko Tanaka | The Design of the 1960s`.

   4. Tot în noul fișier HTML, **adaugă linkul către fișierul CSS**, având grijă ca calea fișierului să ducă corect la `style.css`, din folderul părinte al folderului curent.

   5. În interiorul elementului `body`, **copiază și lipește de pe pagina principală** `header`-ul și `footer`-ul, împreună cu conținutul lor, apoi între ele **adaugă** un element `main` gol, care să țină conținutul unic pe care îl vom scrie pentru pagină.

   6. În interiorul elementului `main` abia adăugat, **adaugă un titlu de cel mai înalt nivel** care spune `Ikko Tanaka`.

   7. Sub titlu, **adaugă două paragrafe** cu conținutul următor:

      > Born in Nara, Japan in 1930, Ikko Tanaka created a style of graphic design that fused modernism principles and aesthetics with the Japanese tradition. As a child he studied art and as a young adult he was involved in modern drama and theatrical study groups. In 1963 he formed Tanaka Design Studio where he worked for corporations such as Mazda, Hanae Mori, Issey Miyake and the International Garden and Greenery Exhibition.
      >
      > He is most well-known for his poster design for the Nihon Buyo performance by the Asian Performing Arts Institute. The poster (pictured above) shows his fusion of modernist sensibilities and traditional Japanese culture through the simplified illustration of a geisha. He designed, among other things, posters, logos, packaging and annual reports. Among his wide ranging work, his designs for the symbols for the Expo '85 in Tsukuba and the World City Expo Tokyo '96 garnered much attention. He died in 2002 of a heart attack at the age of 71.

   8. Fiindcă toate aceste informații ar putea sta singure dacă ar fi scoase din context, **pune** tot ce e în interiorul elementului `main` în elementul semantic potrivit pentru **conținut care ar putea sta singur, ca un document de sine stătător**.

4. Acum hai să ne întoarcem puțin la `index.html`. În lista designerilor importanți, găsește numele lui Ikko Tanaka și **fă din el un link către pagina nouă** despre el. Nu uita să te gândești la folderul *designers* când scrii calea linkului. Ai grijă ca linkul să fie pus *în interiorul* elementului de listă, nu invers.

5. Înapoi în `ikko-tanaka.html`, hai să le dăm utilizatorilor o cale de întoarcere la pagina principală. Am adăugat deja *home* ca unul dintre elementele listei din `nav`-ul din `header`-ul paginii, așa că **fă din el un link către pagina principală,** ținând cont de relația dintre foldere atunci când scrii calea fișierului.

6. Vrem ca meniul de navigare să fie la fel pe toate paginile, așa că **copiază linkul *home* modificat** din `ikko-tanaka.html` și lipește-l ca să **înlocuiești elementul *home* existent din `nav>` de pe pagina principală**. Apoi **modifică linkul** *home* ca să ducă corect la pagina însăși. (E destul de obișnuit ca meniul de navigare al paginii să aibă linkuri către pagina curentă.)

7. În sfârșit, hai să trecem în fișierul CSS și să adăugăm niște stiluri pentru toate linkurile și pentru diversele lor stări posibile:
   1. Pentru linkurile **implicite**, schimbă culoarea textului în: `#006EAC`.
   2. Pentru linkurile **vizitate**, schimbă culoarea în: `#2A4758`.
   3. Pentru linkurile **cu hover**, schimbă culoarea în: `white` și pune culoarea de fundal: `#006EAC`.
   4. Pentru linkurile **cu focus**, schimbă culoarea în: `white` și pune culoarea de fundal: `#AE053E`.
   5. Pentru linkurile **active**, schimbă culoarea în: `white` și pune culoarea de fundal: `black`.

8. Asta a fost tot pentru provocarea asta! Acum descarcă [versiunea terminată](https://htmlandcssguidebook.com/challenge-files/challenge-5.zip) și compară-ți munca cu ea, verificând că:
   1. Toate linkurile merg cum trebuie.
   2. Nu lipsește nimic din noul HTML.
   3. Toate stilurile pentru stările linkurilor sunt scrise corect și merg cum trebuie.

### Provocarea 6 {#challenge-6}

Provocarea asta recapitulează: [Fonturi web](web-fonts.md), [Float și clear](float-clear.md) și [Lățime fluidă](fluid-width.md).

Descarcă: [Fișierele de pornire](https://htmlandcssguidebook.com/challenge-files/challenge-5.zip) \| [Versiunea terminată](https://htmlandcssguidebook.com/challenge-files/challenge-6.zip)

În timp ce lucrezi, nu uita să-ți salvezi des fișierul și să-l verifici în browser, ca să vezi cum se afișează totul.

1. Ca de obicei, provocarea asta pornește de la provocările dinainte, așa că, pentru început, deschide fișierele de data trecută. Sau poți descărca fișierele de pornire de mai sus și poți lucra pe ele.
2. Hai să începem cu fișierul `ikko-tanaka.html`, creat la ultima provocare. Fiindcă vorbim despre designul lui Tanaka, ar fi bine să arătăm un exemplu vizual. Pentru asta:
   1. **Descarcă [această poză](https://htmlandcssguidebook.com/challenge-files/nihon.jpg)** cu unul dintre posterele lui Tanaka în folderul *images*.
   2. În codul din `ikko-tanaka.html`, sub `h1`, **adaugă poza** în pagină. Când scrii calea fișierului către poză, ține minte că fișierul tău curent e într-un subfolder.
   3. Pentru atributul `alt`, folosește textul `Nihon Buyo poster by Ikko Tanaka`.
3. Fiindcă poza îi ajută pe utilizatori să înțeleagă designul lui Tanaka, **pune poza în elementul semantic potrivit**, care înseamnă *un exemplu vizual al subiectului despre care vorbește textul*.
4. Stilurile implicite ale elementului pe care tocmai l-ai adăugat la pasul 3 pun un spațiu cam stângaci în partea stângă a pozei. Folosește instrumentele pentru dezvoltatori ca să afli ce cauzează spațiul în plus și, în fișierul CSS, **elimină spațiul din partea stângă a acestui tip de element**.
5. Acum hai să facem niște schimbări de design mai precise. Fiindcă nu vrem să schimbăm toate exemplele cu poze, va trebui mai întâi să **adăugăm clasa următoare elementului pe care l-ai adăugat la pasul 3:** `design-example`. Acum putem refolosi aceeași clasă pentru exemple asemănătoare de pe paginile despre alți designeri.
6. Acum, în CSS, **selectează clasa `design-example`** și fă următoarele:
   1. Fă ca elementul **să nu fie niciodată mai lat de 30% din părinte**.
   2. Fă ca elementul **să se mute în partea dreaptă a părintelui, cu textul curgând în jurul părții lui stângi**.
   3. Nu vrem ca textul să se lipească stângaci de poză, așa că **adaugă `1rem` de spațiu** în **partea stângă și în partea de jos** a elementului.
7. Dacă îți salvezi fișierele și le verifici în browser, vei observa că poza iese de fapt din coloana textului. Asta pentru că am pus elementul care o conține la o mărime mai mică decât fișierul pozei, așa că trebuie să-i spunem pozei să se micșoreze ca să încapă în părintele ei. E o idee bună să facem această ajustare pentru toate pozele, peste tot, ca să nu mai dăm de aceeași problemă. Pentru asta, în CSS **selectează toate elementele de poză** și aplică următoarele:
   1. Fă ca pozele **să nu devină niciodată mai late de 100% din părinte**.
   2. Dacă tot suntem aici, hai să facem comportamentul pozelor mai previzibil, făcându-le **să se comporte ca un element block**, nu ca un element inline.
8. Acum hai să schimbăm direcția. Când am ales fonturile pentru site, încă nu știam să folosim fonturi web, așa că am folosit fonturi de sistem. Acum hai să profităm de o selecție mai largă, folosind niște Google Fonts:
   1. Intră pe Google Fonts și alege **doar grosimea bold pentru [Oswald](https://fonts.google.com/specimen/Oswald)** și **grosimile regular, regular italic și bold pentru [Merriweather](https://fonts.google.com/specimen/Merriweather)**.
   2. **Adaugă codul de includere de la Google Fonts** în `head`-ul **fiecărui** fișier HTML din proiect.
   3. În CSS, **înlocuiește declarația de font de pe elementul `HTML` cu Merriweather**.
   4. În CSS, **înlocuiește declarația de font pentru titluri cu Oswald**.
   5. Fiindcă am adus doar grosimea bold a fontului Oswald, **elimină declarația care îi dă lui `h1` o grosime normală a fontului**.
9. Gata, încă o provocare terminată! Acum descarcă [versiunea terminată](https://htmlandcssguidebook.com/challenge-files/challenge-6.zip) și compară-ți munca cu ea, verificând că:
   1. Ai folosit elementul semantic corect pentru poză.
   2. Ai stilizat corect în CSS poza și elementul ei părinte.
   3. Ai codul de includere corect pentru Google Fonts.
   4. Verifică-ți încă o dată indentarea.

### Provocarea 7 {#challenge-7}

Provocarea asta recapitulează: [Culori și imagini de fundal](background-colors-images.md) și [Efecte speciale](special-effects.md).

Descarcă: [Fișierele de pornire](https://htmlandcssguidebook.com/challenge-files/challenge-6.zip) \| [Versiunea terminată](https://htmlandcssguidebook.com/challenge-files/challenge-7.zip)

În timp ce lucrezi, nu uita să-ți salvezi fișierul și să-l verifici în browser, ca să vezi cum se afișează totul.

1. Ca de obicei, provocarea asta pornește de la provocările dinainte, așa că, pentru început, deschide fișierele de data trecută. Sau poți descărca fișierele de pornire de mai sus și poți lucra pe ele.
2. Am făcut destul de mult progres cu stilizarea site-ului, dar paginile tot arată cam simplu. Hai să adăugăm o culoare de fundal ca să mai înviorăm lucrurile. **Elementului care ține toate celelalte elemente din pagină adaugă-i culoarea de fundal următoare:** `#FFFEF4`. E discretă, dar dă o căldură plăcută.
3. Acum hai să aducem un pic de entuziasm adevărat în design, cu o imagine de fundal:
   1. **Descarcă** [această poză](https://htmlandcssguidebook.com/challenge-files/dots.png) în folderul *images*, apoi **aplic-o ca imagine de fundal** elementului `html`.
   2. Fă ca imaginea de fundal **să se repete doar pe verticală**, nu și pe orizontală.
   3. Ca să te asiguri că imaginea de fundal nu încurcă niciun conținut al paginii, dă-i elementului `html` **`40px` de padding în partea stângă.**
4. Apoi vom crea pe pagina principală o zonă de prezentare mare (hero), mai interesantă și care atrage atenția:
   1. În `index.html`, **elimină poza** care stă imediat după elementul `h1`.
   2. Apoi pune `h1` într-un **element block fără înțeles** și **dă-i elementului clasa** `hero`.
   3. **Descarcă** [această poză](https://htmlandcssguidebook.com/challenge-files/challenge-hero.jpg) în folderul *images*, apoi **aplic-o ca imagine de fundal** elementului cu clasa `hero`.
   4. Elementul e prea scund ca să se vadă mare parte din imaginea de fundal abia adăugată, așa că fă-l **mereu înalt de cel puțin `38rem`** (cât lățimea elementului `main`).
   5. Imaginea de fundal e tot puțin prea mare, așa că **fă ca imaginea de fundal să arate mereu cât mai mult din ea, umplând totodată tot containerul**.
   6. Ca textul să meargă mai bine cu poza, fă ca în hero **orice text pe care îl conține să fie aliniat la centru**.
   7. Singura problemă acum e că textul e cam greu de citit în unele locuri. Ca să rezolvi asta, dă **doar lui `h1` din hero o umbră de text `white`**. (Niciun alt `h1` de pe site nu trebuie să fie afectat.) Umbra trebuie să fie **deplasată `5px` la dreapta**, **`5px` în jos** și să **nu aibă blur**.
5. E o idee bună să le propui utilizatorilor o acțiune de făcut când ajung prima dată pe site, așa că hai să creăm un link de tip „call to action” (îndemn la acțiune):
   1. În interiorul `div`-ului hero, **adaugă un link ancoră nou** care duce la `h2` *Significant Designers* de mai jos în pagină. (Indiciu: va trebui să adaugi ceva la `h2`. Tu decizi cum să-l numești.)
   2. Ca să-l putem stiliza separat de celelalte linkuri, **dă-i linkului pe care tocmai l-ai adăugat clasa `call-to-action`**.
   3. În CSS, dă-i linkului de îndemn la acțiune **culoarea de fundal** `#0070B0` și **fă textul alb**.
   4. Ca textul să aibă puțin aer, dă-i linkului **padding de `1rem` sus și jos și de `1.5rem` în părți**.
   5. Ca lucrurile să fie un pic mai curate și mai ușor de citit, **fă textul bold și elimină sublinierea**.
   6. **Rotunjește colțurile cutiei cu `.5rem`**, ca să mai îndulcești aspectul.
   7. În sfârșit, ca linkul să iasă în evidență pe imaginea de fundal, **adaugă o umbră `white` cutiei**. Umbra trebuie să fie **deplasată `2px` la dreapta**, **`2px` în jos** și să aibă un **blur de `6px`**.
6. Încă o provocare terminată! Acum descarcă [versiunea terminată](https://htmlandcssguidebook.com/challenge-files/challenge-7.zip) și compară-ți munca cu ea, verificând că:
   1. Noul HTML din fișierul `index.html` e corect.
   2. Ai folosit toate stilurile corecte pentru imaginile de fundal.
   3. Umbrele și colțurile rotunjite folosesc valorile corecte.

### Provocarea 8 {#challenge-8}

Provocarea asta recapitulează: [Proprietatea position](the-position-property.md).

Descarcă: [Fișierele de pornire](https://htmlandcssguidebook.com/challenge-files/challenge-7.zip) \| [Versiunea terminată](https://htmlandcssguidebook.com/challenge-files/challenge-8-complete.zip)

În timp ce lucrezi, nu uita să-ți salvezi fișierul și să-l verifici în browser, ca să vezi cum se afișează totul.

1. Ca de obicei, provocarea asta pornește de la provocările dinainte, așa că, pentru început, deschide fișierele de data trecută. Sau poți descărca fișierele de pornire de mai sus și poți lucra pe ele.

2. Până acum am lăsat headerul paginii destul de simplu. Hai să-i adăugăm niște stiluri:
   1. În CSS, selectează elementul `header` și dă-i **culoarea de fundal** `#0070B0` și **culoarea textului** `white`.
   2. Acum linkul se vede foarte greu pe albastru, așa că dă **doar linkurilor din header** **culoarea textului** `white` și **pune-le și o subliniere**, ca să te asiguri că utilizatorii își dau seama că pot da clic pe ele.
   3. La final, pentru încă puțin aer, desparte textul de marginile cutiei, dându-i headerului `1rem` de **spațiu interior în părți** și `.75rem` de **spațiu interior sus și jos**.

3. Acum că am schimbat aspectul general al headerului, hai să-i modificăm poziția și comportamentul. Fă headerul astfel încât:
   1. Să **rămână pe loc în fereastră când utilizatorul derulează pagina**.
   2. Să fie **lipit de partea de sus** a ferestrei.
   3. Să se întindă tot drumul de la **marginea stângă a ferestrei până la marginea dreaptă** a ferestrei.

4. Acum headerul acoperă o parte din conținutul paginii. Ca să rezolvi asta, **adaugă `12rem` de margin în partea de sus a lui `body`.**

5. Acum hai să ne întoarcem atenția la `ikko-tanaka.html`. Ar fi frumos să le permitem utilizatorilor să pună articolul ăsta la favorite, pentru mai târziu. Imediat după `h1` al paginii, **lipește codul SVG următor:**

   ```html
   <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="butt" stroke-linejoin="arcs" class="favorite-icon">
   <title>Favorite Icon</title>
   <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
   </svg>
   ```

6. Acum ar trebui să vezi iconița, în formă de inimă, sub titlu. Nu ne vom face griji ca să se poată da clic pe ea, fiindcă ne-ar trebui JavaScript ca să facem un sistem de favorite, dar tot o putem stiliza cum vrem:
   1. Iconița are clasa `favorite-icon`, așa că folosește-o ca s-o selectezi în CSS și **aplică o culoare a textului** `#AE053E`. (O parte din codul SVG îi spune să folosească culoarea textului aplicată drept culoarea iconiței.)
   2. Selectează elementul `article` și **setează-i poziția astfel încât să poată servi drept cadru de poziționare pentru copiii lui**.
   3. Setează **poziția iconiței astfel încât să fie poziționată față de `article`** (pe baza schimbării pe care tocmai ai făcut-o).
   4. Fă ca iconița să fie pusă la `1.2rem` **în jos de la marginea de sus** a articolului și la `-4rem` (observă numărul negativ) **în afară, față de marginea stângă** a articolului.
   5. Când termini, poziția iconiței ar trebui să arate așa: ![exemplu vizual al poziției iconiței](challenge-files/icon-example.png)

7. Bună treabă! Acum descarcă [versiunea terminată](https://htmlandcssguidebook.com/challenge-files/challenge-8-complete.zip) și compară-ți munca cu ea, verificând că:
   1. Noul HTML din fișierul `ikko-tanaka.html` e corect.
   2. Toate proprietățile de poziționare și de direcție din CSS sunt corecte.
   3. Ai folosit proprietatea `position` corectă pe elementul `article`.
