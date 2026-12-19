# 1 Prefață {#1-foreword}

> *C nu e un limbaj mare și nu are ce câștiga de pe urma unei cărți mari.*
>
> –Brian W. Kernighan, Dennis M. Ritchie

N-are rost să pierdem vremea cu vorbe, oameni buni, hai să sărim direct la
codul C:

```c
E((ck?main((z?(stat(M,&t)?P+=a+'{'?0:3:
execv(M,k),a=G,i=P,y=G&255,
sprintf(Q,y/'@'-3?A(*L(V(%d+%d)+%d,0)
```

Și au trăit fericiți până la adânci bătrâneți. Sfârșit.

Ce-i asta? Zici că tot nu e clar ceva cu toată povestea asta cu limbajul
de programare C?

Ei bine, ca să fiu sincer, nici eu nu sunt sigur ce face codul de mai sus.
E o bucată dintr-una dintre lucrările de la [International
Obfuscated C Code Contest](https://www.ioccc.org/)[^1] din 2001 (Concursul
internațional de cod C ofuscat), o competiție minunată în care participanții
încearcă să scrie cel mai greu de citit cod C posibil, cu rezultate adesea
surprinzătoare.

Vestea proastă e că, dacă ești începător în toată treaba asta, orice cod C
pe care îl vezi arată probabil ofuscat! Vestea bună e că nu va mai fi așa
pentru mult timp.

Ce vom încerca să facem pe parcursul acestui ghid e să te ducem de la o
confuzie totală, completă și absolută la acel fel de fericire luminată pe
care o poți atinge doar prin programare pură în C. Așa da.

Pe vremuri, C era un limbaj mai simplu. O bună parte dintre
funcționalitățile din această carte și *multe* dintre funcționalitățile din
volumul de referință al bibliotecii nu existau când K&R au scris faimoasa a
doua ediție a cărții lor, în 1988. Cu toate acestea, limbajul a rămas mic
în miezul lui, și sper că l-am prezentat aici într-un mod care pornește de
la acel miez simplu și construiește în jurul lui.

Și asta e scuza mea pentru că am scris o carte atât de hilar de mare pentru
un limbaj atât de mic și concis.

## 1.1 Cui se adresează {#11-audience}

Ghidul ăsta presupune că ai deja niște cunoștințe de programare
dintr-un alt limbaj, cum ar fi
[Python](https://en.wikipedia.org/wiki/Python_(programming_language))[^2],
[JavaScript](https://en.wikipedia.org/wiki/JavaScript)[^3], [Java](https://en.wikipedia.org/wiki/Java_(programming_language))[^4],
[Rust](https://en.wikipedia.org/wiki/Rust_(programming_language))[^5],
[Go](https://en.wikipedia.org/wiki/Go_(programming_language))[^6],
[Swift](https://en.wikipedia.org/wiki/Swift_(programming_language))[^7] etc.
(Programatorii de [Objective-C](https://en.wikipedia.org/wiki/Objective-C)[^8] o
să aibă un drum deosebit de ușor!)

Vom presupune că știi ce sunt variabilele, ce fac buclele, cum
funcționează funcțiile și așa mai departe.

Dacă, dintr-un motiv sau altul, nu ești în situația asta, cel mai bun lucru
pe care sper să ți-l pot oferi e un pic de distracție cinstită la citit.
Singurul lucru pe care ți-l pot promite în mod rezonabil e că ghidul ăsta
nu se va termina cu suspans…
sau *oare* se va termina?

## 1.2 Cum să citești cartea {#12-how-to-read-this-book}

Ghidul are două volume, iar acesta e primul: volumul de tutorial!

Al doilea volum e [referința
bibliotecii](https://beej.us/guide/bgclr/)[^9] și e mult mai mult referință
decât tutorial.

Dacă ești nou, parcurge partea de tutorial în ordine, în general. Cu cât
urci mai sus în capitole, cu atât contează mai puțin să mergi în ordine.

Și oricare ar fi nivelul tău, partea de referință e acolo, cu
exemple complete de apeluri ale funcțiilor din biblioteca standard, ca să-ți
împrospăteze memoria oricând ai nevoie. Bună de citit la un bol de cereale
sau altă dată.

În sfârșit, dacă te uiți în index (dacă citești versiunea tipărită),
intrările din secțiunea de referință sunt scrise cu italic.

## 1.3 Platformă și compilator {#13-platform-and-compiler}

Voi încerca să mă țin de bunul și vechiul [C standard ISO](https://en.wikipedia.org/wiki/ANSI_C)[^10].
Ei, în mare parte. Pe ici, pe colo s-ar putea să o iau razna și să încep să
vorbesc despre [POSIX](https://en.wikipedia.org/wiki/POSIX)[^11] sau ceva de
genul ăsta, dar vom vedea.

Utilizatorii de **Unix** (de exemplu Linux, BSD etc.) pot încerca să ruleze
`cc` sau `gcc` din linia de comandă – s-ar putea să ai deja un compilator
instalat. Dacă nu ai, caută în distribuția ta cum se instalează `gcc` sau `clang`.

Utilizatorii de **Windows** ar trebui să se uite la [Visual Studio
Community](https://visualstudio.microsoft.com/vs/community/)[^12]. Sau, dacă
vrei o experiență mai apropiată de Unix (recomandat!), instalează
[WSL](https://docs.microsoft.com/en-us/windows/wsl/install-win10)[^13] și
`gcc`.

Utilizatorii de **Mac** vor vrea să instaleze
[XCode](https://developer.apple.com/xcode/)[^14], și mai ales
uneltele de linie de comandă.

Există o mulțime de compilatoare, și practic toate vor merge pentru cartea
asta. Iar un compilator de C++ va compila mult cod C (dar nu tot!). Cel mai
bine e să folosești un compilator de C adevărat, dacă poți.

## 1.4 Pagina oficială {#14-official-homepage}

Locația oficială a acestui document este
<https://beej.us/guide/bgc/>[^15]. Poate că
asta se va schimba în viitor, dar e mai probabil ca toate celelalte
ghiduri să fie mutate de pe calculatoarele de la Chico State.

## 1.5 Politica privind emailurile {#15-email-policy}

În general sunt disponibil să ajut cu întrebări pe email, așa că poți să-mi
scrii liniștit, dar nu pot garanta un răspuns. Duc o viață destul de
aglomerată și sunt momente când pur și simplu nu pot răspunde la o întrebare
pe care o ai. Când se întâmplă asta, de obicei șterg mesajul. Nu e nimic
personal; doar că nu voi avea niciodată timp să-ți dau răspunsul detaliat
de care ai nevoie.

Ca regulă, cu cât întrebarea e mai complexă, cu atât sunt mai puține șanse
să răspund. Dacă poți să-ți restrângi întrebarea înainte să mi-o trimiți și
ai grijă să incluzi toate informațiile relevante (cum ar fi platforma,
compilatorul, mesajele de eroare pe care le primești și orice altceva crezi
că m-ar putea ajuta să găsesc problema), ai șanse mult mai mari să primești
un răspuns.

Dacă nu primești răspuns, mai meșterește la problemă, încearcă să găsești
răspunsul, iar dacă tot nu-l găsești, scrie-mi din nou cu informațiile pe
care le-ai aflat și sper că vor fi suficiente ca să te pot ajuta.

Acum că te-am bătut la cap despre cum să-mi scrii și cum să nu-mi scrii, aș
vrea doar să știi că apreciez *pe deplin* toate laudele pe care le-a primit
ghidul de-a lungul anilor. Îmi ridică moralul cu adevărat și mă bucură să
aud că e folosit în scopuri bune! `:-)` Mulțumesc!

## 1.6 Copii ale site-ului (mirroring) {#16-mirroring}

Ești mai mult decât binevenit să faci o copie (mirror) a acestui site, fie
public, fie privat. Dacă faci o copie publică a site-ului și vrei să pun un
link către ea de pe pagina principală, scrie-mi un rând la
[`beej@beej.us`](mailto:beej@beej.us).

## 1.7 Notă pentru traducători {#17-note-for-translators}

Dacă vrei să traduci ghidul într-o altă limbă, scrie-mi la
[`beej@beej.us`](mailto:beej@beej.us) și voi pune un link către traducerea ta
de pe pagina principală. Poți să-ți adaugi liniștit numele și datele de
contact în traducere.

Te rog să ții cont de restricțiile licenței din secțiunea Drepturi de autor
și distribuire, de mai jos.

## 1.8 Drepturi de autor și distribuire {#18-copyright-and-distribution}

Beej’s Guide to C este Copyright © 2021 Brian “Beej Jorgensen” Hall.

Cu excepțiile specifice pentru codul sursă și traduceri, de mai jos, această
lucrare este licențiată sub licența Creative Commons Attribution-Noncommercial-No
Derivative Works 3.0. Ca să vezi o copie a acestei licențe, vizitează
[`https://creativecommons.org/licenses/by-nc-nd/3.0/`](https://creativecommons.org/licenses/by-nc-nd/3.0/)
sau trimite o scrisoare la Creative Commons, 171 Second Street, Suite 300, San
Francisco, California, 94105, USA.

O excepție specifică de la partea „No Derivative Works” (fără lucrări
derivate) a licenței este următoarea: acest ghid poate fi tradus liber în
orice limbă, cu condiția ca traducerea să fie exactă și ghidul să fie
retipărit în întregime. Aceleași restricții de licență se aplică traducerii
ca și ghidului original. Traducerea poate include și numele și datele de
contact ale traducătorului.

Codul sursă C prezentat în acest document este pus în domeniul public
și este complet liber de orice restricție de licență.

Educatorii sunt încurajați să recomande sau să ofere copii ale acestui
ghid studenților lor.

Scrie la [`beej@beej.us`](mailto:beej@beej.us) pentru mai multe informații.

Fontul copertei este Lazenby Computer, de Andrew Young.

## 1.9 Dedicație {#19-dedication}

Cele mai grele lucruri când scrii ghidurile astea sunt:

- Să înveți materia suficient de în detaliu ca s-o poți explica
- Să-ți dai seama care e cel mai bun mod de a o explica clar, un proces
  repetat la nesfârșit, sau cel puțin așa pare
- Să te expui ca o așa-zisă *autoritate*, când de fapt
  sunt doar un om obișnuit care încearcă să înțeleagă totul, la fel ca
  toți ceilalți
- Să continui când atâtea alte lucruri îți atrag atenția

O mulțime de oameni m-au ajutat de-a lungul acestui proces și vreau să le
mulțumesc celor care au făcut posibilă această carte.

- Tuturor celor de pe Internet care au decis să-și împărtășească
  cunoștințele într-o formă sau alta. Împărtășirea liberă a informațiilor
  care te învață ceva e ceea ce face din Internet locul minunat care este.
- Voluntarilor de la [cppreference.com](https://en.cppreference.com/)[^16],
  care construiesc podul ce duce de la specificație la lumea reală.
- Oamenilor săritori și pricepuți de pe
  [comp.lang.c](https://groups.google.com/g/comp.lang.c)[^17] și
  [r/C_Programming](https://www.reddit.com/r/C_Programming/)[^18], care
  m-au ajutat să trec de părțile mai grele ale limbajului.
- Tuturor celor care au trimis corecturi și pull request-uri pentru orice,
  de la instrucțiuni înșelătoare până la greșeli de tipar.

Mulțumesc! ♥

[^1]: <https://www.ioccc.org/>

[^2]: <https://en.wikipedia.org/wiki/Python_(programming_language)>

[^3]: <https://en.wikipedia.org/wiki/JavaScript>

[^4]: <https://en.wikipedia.org/wiki/Java_(programming_language)>

[^5]: <https://en.wikipedia.org/wiki/Rust_(programming_language)>

[^6]: <https://en.wikipedia.org/wiki/Go_(programming_language)>

[^7]: <https://en.wikipedia.org/wiki/Swift_(programming_language)>

[^8]: <https://en.wikipedia.org/wiki/Objective-C>

[^9]: <https://beej.us/guide/bgclr/>

[^10]: <https://en.wikipedia.org/wiki/ANSI_C>

[^11]: <https://en.wikipedia.org/wiki/POSIX>

[^12]: <https://visualstudio.microsoft.com/vs/community/>

[^13]: <https://docs.microsoft.com/en-us/windows/wsl/install-win10>

[^14]: <https://developer.apple.com/xcode/>

[^15]: <https://beej.us/guide/bgc/>

[^16]: <https://en.cppreference.com/>

[^17]: <https://groups.google.com/g/comp.lang.c>

[^18]: <https://www.reddit.com/r/C_Programming/>
