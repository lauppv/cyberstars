# Introducere în curs {#course-introduction}

## 1.1 Privire de ansamblu {#11-overview}

Cursul acesta prezintă limbajul de programare C și se ocupă în mod special de programarea embedded. Presupunem că ai mai lucrat cu un alt limbaj de nivel înalt, cum ar fi Python, BASIC, FORTRAN sau Pascal. Pentru că sistemele embedded sunt complexe, începem cu un sistem desktop obișnuit și examinăm structura limbajului, împreună cu exemple de bază. După ce avem o temelie decentă în sintaxă, structură și ciclul de dezvoltare, trecem la un sistem embedded, și anume la un sistem de dezvoltare bazat pe [Arduino](http://www.arduino.cc/).

Cursul e gândit astfel încât să poți lucra mult acasă, cu un cost minim, dacă vrei (e cu totul opțional, dar programarea acestor mici creaturi poate da dependență, așa că ești avertizat). Pe lângă textul cursului și manualul de laborator care îl însoțește, vei avea nevoie de o placă Arduino Uno (cam 25 de dolari) și de un cablu USB. Ar putea fi util și un mic alimentator de priză pentru ea. Pe internet sunt o mulțime de informații gratuite despre programarea în C, dar, dacă preferi cărțile tipărite și vrei mai multe detalii, poate vrei să cumperi și una dintre numeroasele cărți de programare în C. Două titluri bune sunt cartea lui Kochan, *Programming in C*, și cea scrisă de Deitel & Deitel, *C-How to Program*. Orice carte ai alege, asigură-te că e despre C, nu despre C++. Vei avea nevoie și de un compilator de C pentru desktop. Merge cam oricare, inclusiv Visual C/C++, Borland, CodeWarrior sau chiar GCC. Printre compilatoarele freeware decente de pe internet se numără [Pelles C](http://www.smorgasbordet.com/pellesc/) și [Miracle C](http://www.c-compiler.com/).

## 1.2 Întrebări frecvente {#12-frequently-asked-questions}

### De ce să înveți programare în limbajul C? {#why-learn-c-language-programming}

C e poate cel mai folosit limbaj de dezvoltare din ziua de azi. Doar asta și e un motiv bun să-l iei în considerare, dar mai sunt și altele:

- E un limbaj structurat modern, care a fost standardizat (ANSI).
- E modular, ceea ce permite refolosirea codului.
- E susținut pe scară largă, așa că același cod sursă poate fi folosit pe mai multe platforme, doar recompilându-l pentru noua țintă.
- Popularitatea lui face să existe multe extensii de la terți (biblioteci și module) care „întind” limbajul.
- Verifică tipurile, ceea ce ajută la prinderea erorilor.
- E foarte puternic și îți permite să ajungi „aproape de metal”.
- În general, produce cod foarte eficient (ocupă puțin spațiu și se execută rapid).

### Care e diferența dintre C și C++? {#whats-the-difference-between-c-and-c}

C++ e un superset al lui C. Întâi a apărut C, apoi a apărut C++. De fapt, numele C++ e o glumă de programator, pentru că ++ e operatorul de incrementare din C. Așadar, C++ înseamnă literalmente „incrementează C” sau poate „dă-mi următorul C”. C++ face tot ce face C și încă o grămadă de lucruri pe deasupra. Aceste facilități în plus nu vin gratis, iar aplicațiile embedded de obicei nu-și permit costul lor suplimentar. Prin urmare, deși mult din ce se face pe desktop e scris și în C++, și în C, cea mai mare parte a codului embedded e scrisă în C. Sistemele de dezvoltare pentru desktop sunt numite de obicei sisteme C/C++, adică le știu pe amândouă. Sistemele de dezvoltare embedded pot fi strict C sau chiar o variantă a lui (cum e al nostru).

### De unde pot cumpăra o placă de dezvoltare Arduino? {#where-can-i-buy-an-arduino-development-board}

Placa [Arduino Uno](http://arduino.cc/en/Main/ArduinoBoardUno) se găsește la mulți furnizori, printre care Digi-Key, Mouser, Parts Express și alții. Compară ofertele!

### Care e diferența dintre dezvoltarea pentru PC și programarea embedded? {#whats-the-difference-between-desktop-pc-development-and-embedded-programming}

Dezvoltarea pentru desktop se concentrează pe aplicații pentru calculatoarele de birou: procesoare de text, programe de grafice, jocuri, programe CAD și așa mai departe. La ele se gândesc cei mai mulți oameni când aud cuvântul „calculator”. Programarea embedded se concentrează pe nenumăratele aplicații aproape invizibile care ne înconjoară zi de zi. Exemple sunt codul care face să meargă cuptorul cu microunde, sistemul de gestiune a motorului mașinii, telefonul mobil și multe altele. Ca număr total de unități, aplicațiile embedded le depășesc cu mult pe cele desktop. Poate ai în casă un PC sau chiar câteva, dar probabil folosești zeci de aplicații embedded în fiecare zi. Microcontrolerele embedded sunt de obicei mult mai puțin puternice, dar și mult mai ieftine decât rudele lor din PC-uri. Tehnicile de programare diferite sunt parte integrantă din acest curs și vom petrece destul timp examinându-le.

### Cum se compară C cu Python? {#how-does-c-compare-with-python}

Dacă, la fel ca mulți dintre studenții acestui curs, vii din limbajul [Python](http://www.python.org/), s-ar putea ca unele aspecte din C să ți se pară puțin ciudate la început. Unele pot părea complicate peste măsură. Dar nu te speria. Nucleul limbajului e de fapt simplu. Python tinde să ascundă lucruri de programator, pe când C nu. La început, asta pare să complice lucrurile, și chiar așa e în cazul celor mai simple programe, dar la sarcini mai complicate C tinde să meargă direct la miezul problemei. Multe feluri de prelucrare a datelor și de control al hardware-ului sunt mult mai directe și mai eficiente în C decât în alte limbaje. Un aspect practic e că C e un limbaj compilat, pe când majoritatea versiunilor de Python sunt în esență interpretate. Asta înseamnă un pas în plus în ciclul de dezvoltare, dar programul compilat care rezultă e mult mai eficient. Vom vedea puțin mai târziu de ce.

### Cum se compară C cu limbajul de asamblare? {#how-does-c-compare-with-assembly-language}

În mod tradițional, limbajul de asamblare s-a folosit când spațiul ocupat de cod și viteza erau de cea mai mare importanță. Cu ani în urmă, practic tot ce era embedded se scria în limbaj de asamblare. Pe măsură ce microcontrolerele au devenit mai puternice, iar compilatoarele de C s-au îmbunătățit, roata s-a întors. Dezavantajele limbajului de asamblare trag acum mai greu în balanță. Limbajul de asamblare e specific procesorului, nestructurat, nestandardizat și nici prea ușor de citit sau de scris. C oferă acum performanțe asemănătoare cu ale limbajului de asamblare, dar cu toate avantajele unui limbaj structurat modern.
