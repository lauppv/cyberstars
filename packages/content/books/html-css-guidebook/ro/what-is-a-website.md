# Ce este un site? {#what-is-a-website}

Folosești site-uri tot timpul și sigur știi, din instinct, cum să folosești unul. Dar ce este, de fapt, un site?

## O rețea de calculatoare {#a-network-of-computers}

Probabil ai auzit că internetul este o „rețea de calculatoare”. Asta înseamnă doar că e format din o grămadă de calculatoare care pot vorbi între ele și își pot trimite informații unul altuia. Aici intră calculatoarele de birou, laptopurile, telefoanele, tabletele, chiar și electrocasnicele și becurile inteligente. Cât timp sunt conectate la internet, oricare dintre ele poate vorbi cu oricare altul.

Toate aceste tipuri de calculatoare sunt importante, dar hai să ne uităm la un tip foarte special de calculator, care nu e doar *conectat* la internet, ci e o parte de bază din felul în care funcționează internetul. Acest tip de calculator se numește **server**.

Un server seamănă mult cu orice alt calculator. Are un procesor, un hard disk și un sistem de operare. Ce îl face special e *treaba* pe care o face: păstrează și oferă conținut web, mai ales fișierele din care sunt făcute site-urile.

> Te poți gândi la un server ca la o **casă pentru conținutul web**.

Orice site public trebuie să locuiască pe un server, undeva, ca fișierele din care e făcut să poată fi trimise oricărui alt calculator de pe internet, de fiecare dată când un utilizator vrea să vadă site-ul.

## Cum găsim site-urile {#finding-websites}

### Adrese IP {#ip-addresses}

Pe internet sunt nenumărate servere. Așa că, atunci când **browserul** tău (programul cu care deschizi site-uri) vrea să găsească un anumit site, trebuie să afle *pe care server anume* locuiește site-ul pe care vrea să-l arate. Am spus mai devreme că serverele sunt ca niște case pentru conținutul web. Și, la fel ca o casă adevărată, fiecare are o adresă unică, numită **adresă IP**, de la Internet Protocol Address (adresa după protocolul internetului). (De fapt, orice calculator conectat la internet are adresa IP proprie, dar deocamdată rămânem la servere.)

> Adresele IP sunt **identificatori numerici** pentru calculatoarele de pe internet.

### DNS și nume de domeniu {#dns-and-domain-names}

Din păcate, adresele IP sunt șiruri lungi de cifre și puncte (de exemplu, 123.456.78.89), pe care noi, oamenii, nu le ținem minte ușor. Imaginează-ți că ar trebui să ții minte o asemenea adresă pentru fiecare site pe care ai vrea să-l vizitezi vreodată! Din fericire, există un sistem numit **DNS** (Domain Name System, sistemul numelor de domeniu), a cărui treabă e să ne ușureze viața.

Să ne întoarcem la comparația cu serverul ca o casă. Poate nu țin minte adresa unui loc unde vreau să merg, dar dacă îi țin minte *numele*, pot căuta într-un ghid, ca Google Maps sau o carte de telefon de pe vremuri, ca să aflu numărul de pe stradă. DNS-ul e ca acea carte de telefon. Tot ce trebuie să țin minte e **numele de domeniu** al site-ului.

> Numele de domeniu sunt **nume pentru site-uri**, simple și ușor de ținut minte.

Chiar dacă nu știai cum se numesc, numele de domeniu îți sunt probabil foarte cunoscute. Sunt lucruri ca „wikipedia.org” sau „google.com”.

### Totul la un loc {#putting-it-all-together}

De fiecare dată când scrii un nume de domeniu în bara de adrese a browserului, se întâmplă așa:

1. Browserul se adresează serviciului DNS și cere adresa IP care corespunde numelui de domeniu pe care l-ai scris.
2. DNS-ul caută adresa IP corectă și i-o spune browserului.
3. Browserul se adresează apoi serverului de la adresa IP primită și îi cere fișierele site-ului.
4. Serverul trimite fișierele site-ului browserului.
5. Browserul citește instrucțiunile din acele fișiere și construiește site-ul, ca să-l vezi.

Toate astea se întâmplă într-o fracțiune de secundă, de fiecare dată când vizitezi un site!

## Cum se construiesc paginile {#how-pages-are-built}

Cum am spus deja, site-urile sunt făcute din fișiere, iar browserele construiesc site-urile din acele fișiere. Hai să vedem mai de aproape ce înseamnă asta.

Probabil știi că site-urile sunt scrise în limbaje de cod. Iar documentele pline de diverse tipuri de cod sunt cele mai obișnuite fișiere din care se fac site-urile. Te poți gândi la aceste fișiere ca la niște planuri de construcție care îi spun browserului *cum* să construiască fiecare site. În comparația asta, gândește-te la browser ca la un constructor cu cască pe cap, care citește planurile și urmează instrucțiunile primite.

> Gândește-te la fișierele de cod ca la **planuri** care îi spun browserului cum să **construiască site-ul**.

De fiecare dată când se încarcă o pagină web, browserul trebuie să citească din nou instrucțiunile și să reconstruiască toată pagina.

## Limbaje de cod și tipuri de fișiere {#code-languages-and-file-types}

Pentru a face site-uri se folosesc de obicei câteva tipuri de limbaje de cod și de fișiere. Hai să ne uităm la cele mai importante.

### HTML {#html}

HTML vine de la **HyperText Markup Language**. „HyperText” înseamnă că poți folosi linkuri ca să treci de la o pagină la alta. „Markup Language” (limbaj de marcare) înseamnă că dai înțeles textului sau altui conținut „marcându-l”, cam cum un profesor pune comentarii și semne cu roșu pe o lucrare pe care o corectează.

> Treaba HTML-ului este să **structureze și să identifice conținutul** unei pagini web.

Pe scurt, acolo hotărăști ce apare *pe* pagină și ce rol vrei să aibă fiecare parte. Codul spune lucruri ca „acesta e un paragraf”, „acesta e cel mai important titlu” sau „acesta e un buton”. Toate astea sunt explicate mai pe larg în capitolul [Introducere în HTML](html-introduction.md) din această carte.

### CSS {#css}

CSS vine de la **Cascading Style Sheets** (foi de stil în cascadă), ceea ce înseamnă pur și simplu că e un document care dă informații despre aspect.

> Treaba CSS-ului este să stabilească **stilul vizual** și **aspectul** unei pagini web.

Cu el alegi lucruri ca acestea: culorile, fonturile, spațiile și layoutul conținutului dat în HTML. Codul spune lucruri ca „fă toate paragrafele albastre”, „pune atâta spațiu sub un anumit titlu” sau „pune bara laterală în stânga conținutului principal”. Subiectul e explicat mai departe în capitolul [Introducere în CSS](introduction-to-css.md) din această carte.

### Fișiere media {#media-files}

Site-urile folosesc des și media, ca **poze, video sau sunet**. De obicei, fiecare bucată de media e un fișier separat, iar pentru site-uri se folosesc câteva formate de fișier obișnuite. De exemplu, pozele pot fi în formatele jpg, png, gif sau svg.

Un anumit cod HTML arată ce fișier media să se folosească și unde să apară în pagină. Pentru un exemplu, vezi capitolul despre [poze în HTML](images.md)

### Limbaje de programare {#programming-languages}

Dacă HTML arată ce e *pe* o pagină web, iar CSS spune *cum arată*, limbajele de programare există ca să hotărască ce *face*. HTML poate oferi linkuri simple și câteva alte tipuri foarte simple de interactivitate. Dar ca o pagină web să facă ceva cu adevărat interactiv, cum ar fi o plată la finalul unei comenzi, comentarii sau postări pe rețele sociale, ai nevoie de unul dintre aceste limbaje de programare.

> Limbajele de programare creează interactivitate și comportament **avansat**.

Există multe limbaje de programare și fiecare are punctele lui tari și slabe, dar cel mai folosit azi pe web este **javascript**. La baza lor, toate limbajele de programare se scriu cu o serie de instrucțiuni „dacă/atunci”. De exemplu: „*dacă* utilizatorul apasă un anumit buton, *atunci* fă să apară o fereastră”.

Cartea asta se ocupă doar de HTML și CSS, dar e important să știi puțin despre limbajele de programare și despre rolul lor în interacțiunea de pe web.

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/intro-websites)
