# 2 Hello, World! {#2-hello-world}

## 2.1 La ce să te aștepți de la C {#21-what-to-expect-from-c}

> *„Unde duc scările astea?”*  
> *„Duc în sus.”*
>
> —Ray Stantz și Peter Venkman, Ghostbusters

C e un limbaj de nivel jos.

Nu a fost dintotdeauna așa. Pe vremuri, când oamenii cioplau cartele
perforate din granit, C era o cale incredibilă de a scăpa de corvoada
limbajelor de nivel și mai jos, cum ar fi [limbajul de
asamblare](https://en.wikipedia.org/wiki/Assembly_language)[^1].

Dar acum, în vremurile astea moderne, limbajele din generația actuală oferă
tot felul de funcționalități care nu existau în 1972, când a fost inventat
C. Asta înseamnă că C e un limbaj destul de simplu, fără prea multe
funcționalități. Poate face *orice*, dar s-ar putea să te pună la muncă
pentru asta.

Atunci de ce l-am mai folosi azi?

- Ca unealtă de învățare: C nu e doar o bucată venerabilă din istoria
  informaticii, ci e legat de [hardware-ul gol (bare metal)](https://en.wikipedia.org/wiki/Bare_machine)[^2]
  într-un fel în care limbajele de azi nu sunt. Când înveți C, înveți cum
  comunică software-ul cu memoria calculatorului la nivel jos. Nu există
  centuri de siguranță. Vei scrie programe care crapă, te asigur. Și asta
  face parte din distracție!

- Ca unealtă utilă: C e folosit încă pentru anumite aplicații, cum ar fi
  construirea de [sisteme de operare](https://en.wikipedia.org/wiki/Operating_system)[^3] sau în [sisteme
  embedded](https://en.wikipedia.org/wiki/Embedded_system)[^4]. (Deși
  limbajul de programare [Rust](https://en.wikipedia.org/wiki/Rust_(programming_language))[^5] trage cu
  ochiul la ambele domenii!)

Dacă știi deja un alt limbaj, multe lucruri din C sunt ușoare. C a inspirat
multe alte limbaje și vei vedea bucăți din el în Go, Rust, Swift, Python,
JavaScript, Java și tot felul de alte limbaje. Părțile acelea îți vor fi
familiare.

Singurul lucru din C de care se împiedică oamenii sunt *pointerii*. Practic
tot restul e familiar, dar pointerii sunt ciudații. Conceptul din spatele
pointerilor e probabil unul pe care îl știi deja, dar C te obligă să fii
explicit în privința lui, folosind operatori pe care probabil nu i-ai mai
văzut până acum.

E cu atât mai perfid cu cât, odată ce [*pricepi cu adevărat* (*grok*)](https://en.wikipedia.org/wiki/Grok)[^6]
pointerii, ei devin brusc ușori. Dar până în acel moment, sunt ca niște
țipari alunecoși.

Tot restul din C înseamnă doar să memorezi un alt mod (sau uneori același
mod!) de a face ceva ce ai mai făcut. Pointerii sunt partea ciudată. Și,
s-ar putea spune, chiar și pointerii sunt variațiuni pe o temă pe care
probabil o cunoști.

Așa că pregătește-te pentru o aventură zgomotoasă, cât de aproape de inima
calculatorului poți ajunge fără limbaj de asamblare, în cel mai influent
limbaj de programare din toate timpurile[^7]. Ține-te bine!

## 2.2 Hello, World! {#22-hello-world}

Acesta e exemplul canonic de program C. Toată lumea îl folosește. (Reține
că numerele din stânga sunt doar ca să te poți orienta la citit și nu fac
parte din codul sursă.)

```c numbers
/* Hello world program */

#include <stdio.h>

int main(void)
{
    printf("Hello, World!\n");  // Actually do the work here
}
```

O să ne punem mănușile de cauciuc lungi și groase, o să apucăm un bisturiu
și o să tăiem chestia asta ca să vedem ce o face să meargă. Așa că
spală-te pe mâini, pentru că pornim. Tăiem foarte ușor…

Să scăpăm întâi de partea ușoară: tot ce e între digrafele `/*` și `*/` e
un comentariu și va fi ignorat complet de compilator. La fel și tot ce e
pe o linie după `//`. Asta îți permite să lași mesaje pentru tine și
pentru alții, ca atunci când revii și îți citești codul în viitorul
îndepărtat să știi ce naiba încercai să faci. Crede-mă, o să uiți; se
întâmplă.

Acum, ce e `#include` ăsta? SCÂRBOS! Ei bine, îi spune preprocesorului C
să ia conținutul altui fișier și să-l insereze în cod exact *acolo*.

Stai – ce e un preprocesor C? Bună întrebare. Compilarea are două
etape[^8]: preprocesorul și compilatorul. Tot ce începe cu semnul diez,
simbolul hash sau „octothorpe” (`#`) e ceva cu care lucrează preprocesorul
înainte ca compilatorul să apuce măcar să pornească. *Directivele de
preprocesor* obișnuite, cum li se spune, sunt `#include` și `#define`.
Mai multe despre asta mai târziu.

Înainte să mergem mai departe, de ce m-aș obosi măcar să-ți spun că semnul
diez se numește octothorpe? Răspunsul e simplu: cred că cuvântul
octothorpe e atât de nemaipomenit de amuzant, încât trebuie să-i răspândesc
numele fără niciun motiv de câte ori am ocazia. Octothorpe. Octothorpe,
octothorpe, octothorpe.

Deci, *în fine*. După ce preprocesorul C a terminat de preprocesat tot,
rezultatul e gata ca compilatorul să-l ia și să producă [cod în limbaj de
asamblare](https://en.wikipedia.org/wiki/Assembly_language)[^9], [cod
mașină](https://en.wikipedia.org/wiki/Machine_code)[^10] sau ce are de gând să facă. Codul mașină e
„limbajul” pe care îl înțelege procesorul, și îl poate înțelege *foarte
repede*. Acesta e unul dintre motivele pentru care programele C tind să
fie rapide.

Nu-ți face griji deocamdată de detaliile tehnice ale compilării; ajunge să
știi că sursa ta trece prin preprocesor, apoi ce iese de acolo trece prin
compilator, iar acesta îți produce un executabil pe care să-l rulezi.

Și restul liniei? Ce e `<stdio.h>`? Acesta e ceea ce se numește un *fișier
header*. Îl dă de gol acel punct-h de la final. De fapt, e fișierul header
„Standard I/O” (intrare/ieșire standard, `stdio`), pe care vei ajunge să-l
cunoști și să-l iubești. Ne dă acces la o grămadă de funcționalități de
I/O[^11]. Pentru programul nostru demonstrativ, afișăm string-ul „Hello,
World!”, așa că avem nevoie în special de acces la funcția `printf()` ca
să facem asta. Fișierul `<stdio.h>` ne dă acest acces. Practic, dacă am fi
încercat să folosim `printf()` fără `#include <stdio.h>`, compilatorul s-ar
fi plâns.

De unde am știut că trebuie să fac `#include <stdio.h>` pentru `printf()`?
Răspuns: scrie în documentație. Dacă ești pe un sistem Unix, `man 3 printf`
și îți va spune chiar în partea de sus a paginii de manual ce
fișiere header sunt necesare. Sau vezi secțiunea de referință din cartea
asta. `:-)`

Doamne sfinte. Toate astea doar pentru prima linie! Dar, să recunoaștem, a
fost disecată complet. Niciun mister nu va rămâne!

Așa că trage puțin aer…uită-te din nou peste codul de exemplu. Mai sunt
doar câteva linii ușoare.

Bine ai revenit din pauză! Știu că n-ai luat de fapt o pauză; doar îți
făceam pe plac.

Linia următoare e `main()`. Aceasta e definiția funcției `main()`; tot ce
e între acoladele încârligate (`{` și `}`) face parte din definiția
funcției.

(Apropo, cum *apelezi* o altă funcție? Răspunsul stă în linia cu
`printf()`, dar ajungem la ea într-un minut.)

Ei bine, funcția main e una specială în multe privințe, dar una se
remarcă dintre toate: e funcția care va fi apelată automat când programul
tău începe să se execute. Nimic de-al tău nu e apelat înainte de `main()`.
În cazul exemplului nostru, asta merge perfect, pentru că tot ce vrem e să
afișăm o linie și să ieșim.

A, încă ceva: odată ce execuția programului trece de finalul lui `main()`,
acolo jos la acolada încârligată de închidere, programul se va termina și
vei fi înapoi la promptul din linia de comandă.

Deci acum știm că programul a adus un fișier header, `stdio.h`, și a
declarat o funcție `main()` care se va executa când pornește programul. Ce
bunătăți sunt în `main()`?

Mă bucur atât de mult că ai întrebat. Serios! Avem o singură bunătate: un
apel al funcției `printf()`. Îți poți da seama în mai multe feluri că acesta
e un apel de funcție și nu o definiție de funcție, dar un indiciu e lipsa
acoladelor încârligate după el. Și închei apelul de funcție cu punct și
virgulă, ca să știe compilatorul că acolo se termină expresia. Vei pune
punct și virgulă după aproape orice, după cum vei vedea.

Îi dai un argument funcției `printf()`: un string care să fie afișat când
o apelezi. A, da – apelăm o funcție! Suntem tari! Stai, stai – nu te
umfla în pene. Ce e `\n` ăla nebunesc de la finalul string-ului? Ei bine,
majoritatea caracterelor din string se vor afișa exact cum sunt stocate.
Dar există anumite caractere pe care nu le poți afișa bine pe ecran și care
sunt incluse ca coduri de două caractere cu backslash. Unul dintre cele mai
populare e `\n` (citit „backslash-N” sau pur și simplu „linie nouă”), care
corespunde caracterului *linie nouă* (newline). Acesta e caracterul care
face ca afișarea să continue la începutul liniei următoare în loc de cea
curentă. E ca și cum ai apăsa Enter la finalul liniei.

Așa că copiază codul ăsta într-un fișier numit `hello.c` și compilează-l.
Pe o platformă de tip Unix (de exemplu Linux, BSD, Mac sau WSL), din linia
de comandă îl vei compila cu o comandă ca asta:

```shell
gcc -o hello hello.c
```

(Asta înseamnă „compilează `hello.c` și scoate un executabil numit
`hello`”.)

După ce s-a terminat, ar trebui să ai un fișier numit `hello` pe care îl
poți rula cu comanda asta:

```text
./hello
```

(Acel `./` din față îi spune shell-ului să „ruleze din directorul
curent”.)

Și vezi ce se întâmplă:

```text
Hello, World! 
```

E gata și testat! Dă-i drumul în producție!

## 2.3 Detalii despre compilare {#23-compilation-details}

Hai să vorbim puțin mai mult despre cum se compilează programele C și ce se
întâmplă acolo în culise.

Ca și alte limbaje, C are *cod sursă*. Dar, în funcție de limbajul din care
vii, s-ar putea să nu fi fost niciodată nevoit să-ți *compilezi* codul sursă
într-un *executabil*.

Compilarea e procesul prin care iei codul tău sursă C și îl transformi
într-un program pe care sistemul tău de operare îl poate executa.

Programatorii de JavaScript și Python nu sunt deloc obișnuiți cu un pas de
compilare separat – deși în culise el are loc! Python îți compilează codul
sursă în ceva numit *bytecode*, pe care mașina virtuală Python îl poate
executa. Programatorii de Java sunt obișnuiți cu compilarea, dar ea produce
bytecode pentru mașina virtuală Java (Java Virtual Machine).

Când compilezi C, se generează *cod mașină*. Acestea sunt acele 1 și 0 care
pot fi executate direct și rapid de procesor.

> Limbajele care de obicei nu sunt compilate se numesc limbaje
> *interpretate*. Dar, cum am spus despre Java și Python, și ele au un pas
> de compilare. Și nicio regulă nu spune că C nu poate fi interpretat.
> (Există interpretoare de C!) Pe scurt, e o grămadă de zone gri.
> Compilarea, în general, înseamnă doar să iei codul sursă și să-l
> transformi într-o altă formă, mai ușor de executat.

Compilatorul C e programul care face compilarea.

Cum am spus deja, `gcc` e un compilator instalat pe multe [sisteme de
operare de tip Unix](https://en.wikipedia.org/wiki/Unix)[^12]. Și e rulat
de obicei din linia de comandă, într-un terminal, dar nu întotdeauna. Îl
poți rula și din IDE-ul tău.

Deci cum compilăm din linia de comandă?

## 2.4 Compilarea cu `gcc` {#24-building-with-gcc}

Dacă ai un fișier sursă numit `hello.c` în directorul curent, îl poți
compila într-un program numit `hello` cu această comandă, tastată într-un
terminal:

```shell
gcc -o hello hello.c
```

`-o` înseamnă „scrie rezultatul în acest fișier”[^13]. Iar la final e
`hello.c`, numele fișierului pe care vrem să-l compilăm.

Dacă sursa ta e împărțită în mai multe fișiere, le poți compila pe toate
împreună (aproape ca și cum ar fi un singur fișier, dar regulile sunt de
fapt mai complicate de atât) punând toate fișierele `.c` în linia de
comandă:

```shell
gcc -o awesomegame ui.c characters.c npc.c items.c
```

și vor fi compilate toate împreună într-un executabil mare.

Ajunge cât să începi – mai târziu vom vorbi în detaliu despre mai multe
fișiere sursă, fișiere obiect și tot felul de chestii distractive.

## 2.5 Compilarea cu `clang` {#25-building-with-clang}

Pe Mac, compilatorul implicit nu e `gcc` – e `clang`. Dar e instalat și un
wrapper (un program-înveliș), ca să poți rula `gcc` și să meargă în
continuare.

Poți instala și compilatorul `gcc` propriu-zis prin
[Homebrew](https://formulae.brew.sh/formula/gcc)[^14] sau pe altă cale.

## 2.6 Compilarea din IDE-uri {#26-building-from-ides}

Dacă folosești un *mediu de dezvoltare integrat* (Integrated Development
Environment, IDE), probabil nu trebuie să compilezi din linia de comandă.

În Visual Studio, `CTRL-F7` compilează, iar `CTRL-F5` rulează.

În VS Code, poți apăsa `F5` ca să rulezi prin debugger. (Va trebui să
instalezi extensia C/C++.)

În XCode, poți compila cu `COMMAND-B` și rula cu `COMMAND-R`. Ca să obții
uneltele de linie de comandă, caută pe Google „XCode command line tools” și
vei găsi instrucțiunile de instalare.

Ca să începi, te încurajez să încerci să compilezi și din linia de comandă
– e istorie!

## 2.7 Versiunile limbajului C {#27-c-versions}

C a parcurs un drum lung de-a lungul anilor și a avut multe versiuni cu
nume care descriu ce dialect al limbajului folosești.

Acestea se referă în general la anul specificației.

Cele mai cunoscute sunt C89, C99, C11 și C23. În cartea asta ne vom
concentra pe ultima.

Dar iată un tabel mai complet:

| Versiune | Descriere |
| --- | --- |
| K&R C | 1978, originalul. Poartă numele lui Brian Kernighan și Dennis Ritchie. Ritchie a proiectat și a scris limbajul, iar Kernighan a fost coautor al cărții despre el. Rar mai vezi azi cod K&R original. Dacă vezi, va arăta ciudat, cum arată engleza medievală pentru cititorii de engleză modernă. |
| **C89**, ANSI C, C90 | În 1989, American National Standards Institute (ANSI) a produs o specificație a limbajului C care a dat tonul pentru C până în ziua de azi. Un an mai târziu, frâiele au fost predate International Organization for Standardization (ISO), care a produs identicul C90. |
| C95 | O completare rar menționată a lui C89, care a adăugat suport pentru wide characters. |
| **C99** | Prima revizie mare, cu multe adăugiri la limbaj. Lucrul pe care și-l amintesc cei mai mulți e adăugarea comentariilor de tip `//`. Aceasta e cea mai populară versiune de C folosită la momentul scrierii. |
| **C11** | Această actualizare majoră include suport pentru Unicode și multi-threading. Ține cont că, dacă începi să folosești aceste funcționalități ale limbajului, s-ar putea să sacrifici portabilitatea față de locurile care au rămas blocate în lumea C99. Dar, sincer, 1999 începe să fie de ceva vreme în urmă. |
| C17, C18 | Actualizare de corecturi pentru C11. C17 pare să fie numele oficial, dar publicarea a fost amânată până în 2018. Din câte îmi dau seama, cele două sunt interschimbabile, C17 fiind preferat. |
| C23 | Cea mai recentă specificație. |

Poți forța GCC să folosească unul dintre aceste standarde cu argumentul de
linie de comandă `-std=`. Dacă vrei să fie pretențios cu standardul,
adaugă `-pedantic`.

De exemplu:

```shell
gcc -std=c11 -pedantic foo.c
```

În cartea asta, compilez programele pentru C23 cu toate avertismentele
activate:

```shell
gcc -Wall -Wextra -std=c23 -pedantic foo.c
```

[^1]: <https://en.wikipedia.org/wiki/Assembly_language>

[^2]: <https://en.wikipedia.org/wiki/Bare_machine>

[^3]: <https://en.wikipedia.org/wiki/Operating_system>

[^4]: <https://en.wikipedia.org/wiki/Embedded_system>

[^5]: <https://en.wikipedia.org/wiki/Rust_(programming_language)>

[^6]: <https://en.wikipedia.org/wiki/Grok>

[^7]: Știu că o să se găsească cineva să se certe cu mine pe tema asta,
    dar trebuie să fie măcar în primele trei, nu?

[^8]: Ei, tehnic vorbind sunt mai mult de două, dar hai să ne prefacem că
    sunt două – ce nu știi nu te doare, nu?

[^9]: <https://en.wikipedia.org/wiki/Assembly_language>

[^10]: <https://en.wikipedia.org/wiki/Machine_code>

[^11]: Tehnic vorbind, conține directive de preprocesor și prototipuri de
    funcții (mai multe despre asta mai târziu) pentru nevoile obișnuite de
    intrare și ieșire.

[^12]: <https://en.wikipedia.org/wiki/Unix>

[^13]: Dacă nu-i dai un nume de fișier de ieșire, va scrie implicit
    într-un fișier numit `a.out` – numele ăsta își are rădăcinile adânc în
    istoria Unix.

[^14]: <https://formulae.brew.sh/formula/gcc>
