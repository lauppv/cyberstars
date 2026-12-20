# 18 Mediul exterior {#18-the-outside-environment}

Când rulezi un program, de fapt tu vorbești cu shell-ul și îi spui: „Hei,
te rog, rulează chestia asta.” Iar shell-ul zice „Sigur” și apoi îi spune
sistemului de operare: „Hei, ai putea, te rog, să faci un proces nou și să
rulezi chestia asta?” Și, dacă totul merge bine, sistemul de operare se
conformează și programul tău rulează.

Dar în afara programului tău, în shell, există o lume întreagă cu care
poți interacționa din C. Ne vom uita la câteva dintre lucrurile astea în
acest capitol.

## 18.1 Argumentele din linia de comandă {#181-command-line-arguments}

Multe utilitare din linia de comandă acceptă *argumente din linia de
comandă*. De exemplu, dacă vrem să vedem toate fișierele care se termină
în `.txt`, putem scrie ceva de genul ăsta pe un sistem de tip Unix:

```shell
ls *.txt
```

(sau `dir` în loc de `ls` pe un sistem Windows).

În cazul ăsta, comanda e `ls`, dar argumentele ei sunt toate fișierele
care se termină în `.txt`[^1].

Deci cum putem vedea ce i se transmite programului din linia de comandă?

Să zicem că avem un program numit `add`, care adună toate numerele
transmise în linia de comandă și afișează rezultatul:

```shell
./add 10 30 5
45
```

Cu ăsta sigur îmi plătesc facturile!

Dar, serios acum, e o unealtă grozavă ca să vezi cum iei acele argumente
din linia de comandă și cum le desfaci.

Mai întâi, hai să vedem cum le obținem, pur și simplu. Pentru asta, o să
avem nevoie de un `main()` nou!

Iată un program care afișează toate argumentele din linia de comandă. De
exemplu, dacă numim executabilul `foo`, îl putem rula așa:

```shell
./foo i like turtles
```

și vom vedea rezultatul ăsta:

```text
arg 0: ./foo
arg 1: i
arg 2: like
arg 3: turtles
```

E un pic ciudat, pentru că argumentul zero e chiar numele executabilului.
Dar e doar ceva cu care trebuie să te obișnuiești. Argumentele propriu-zise
vin imediat după.

Sursa:

```c numbers
#include <stdio.h>

int main(int argc, char *argv[])
{
    for (int i = 0; i < argc; i++) {
        printf("arg %d: %s\n", i, argv[i]);
    }
}
```

Uau! Ce se întâmplă cu semnătura funcției `main()`? Ce sunt `argc` și
`argv`[^2] (pronunțate *arg-si* și *arg-vi*)?

Hai să începem cu cel ușor: `argc`. Ăsta e *numărul de argumente*
(argument count), inclusiv numele programului. Dacă te gândești la toate
argumentele ca la un array de string-uri, ceea ce exact sunt, atunci te
poți gândi la `argc` ca la lungimea acelui array, ceea ce exact este.

Așa că ce facem în bucla aia e să trecem prin toate `argv`-urile și să le
afișăm pe rând, astfel că, pentru o intrare dată:

```shell
./foo i like turtles
```

primim rezultatul corespunzător:

```text
arg 0: ./foo
arg 1: i
arg 2: like
arg 3: turtles
```

Cu asta în minte, ar trebui să fim gata pentru programul nostru de adunat.

Planul nostru:

- Ne uităm la toate argumentele din linia de comandă (după `argv[0]`,
  numele programului)
- Le convertim în întregi
- Le adunăm la un total parțial
- Afișăm rezultatul

Hai la treabă!

```c numbers
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char **argv)
{
    int total = 0;

    for (int i = 1; i < argc; i++) {  // Start at 1, the first argument
        int value = atoi(argv[i]);    // strtol() has better error handling

        total += value;
    }

    printf("%d\n", total);
}
```

Exemple de rulare:

```shell
$ ./add
0
$ ./add 1
1
$ ./add 1 2
3
$ ./add 1 2 3
6
$ ./add 1 2 3 4
10
```

Desigur, s-ar putea să se înece dacă îi dai ceva ce nu e întreg, dar
protejarea împotriva asta rămâne ca exercițiu pentru cititor.

### 18.1.1 Ultimul `argv` e `NULL` {#1811-the-last-argv-is-null}

O curiozitate amuzantă despre `argv` e că după ultimul string vine un
pointer `NULL`.

Adică:

```c
argv[argc] == NULL
```

e întotdeauna adevărat!

Poate părea fără rost, dar se dovedește util în câteva locuri; ne vom uita
chiar acum la unul dintre ele.

### 18.1.2 Alternativa: `char **argv` {#1812-the-alternate-char-argv}

Ține minte că, atunci când apelezi o funcție, C nu face diferența între
notația de array și notația de pointer în semnătura funcției.

Adică acestea sunt la fel:

```c
void foo(char a[])
void foo(char *a)
```

Ei bine, a fost comod să ne gândim la `argv` ca la un array de string-uri,
adică un array de `char*`, așa că asta avea sens:

```c
int main(int argc, char *argv[])
```

dar, din cauza echivalenței, ai putea scrie și:

```c
int main(int argc, char **argv)
```

Da, ăsta e un pointer către un pointer, n-ai ce zice! Dacă îți e mai ușor,
gândește-te la el ca la un pointer către un string. Dar, de fapt, e un
pointer către o valoare care arată spre un `char`.

Amintește-ți și că acestea sunt echivalente:

```c
argv[i]
*(argv + i)
```

ceea ce înseamnă că poți face aritmetică de pointeri pe `argv`.

Așa că un mod alternativ de a consuma argumentele din linia de comandă ar
putea fi să mergem pur și simplu de-a lungul array-ului `argv`, avansând
un pointer până dăm de acel `NULL` de la final.

Hai să ne modificăm programul de adunat ca să facă asta:

```c numbers
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char **argv)
{
    int total = 0;
    
    // Cute trick to get the compiler to stop warning about the
    // unused variable argc:
    (void)argc;

    for (char **p = argv + 1; *p != NULL; p++) {
        int value = atoi(*p);  // Use strtol() for better error handling

        total += value;
    }

    printf("%d\n", total);
}
```

Personal, folosesc notația de array ca să accesez `argv`, dar am văzut și
stilul ăsta pe ici, pe colo.

### 18.1.3 Curiozități {#1813-fun-facts}

Încă vreo câteva lucruri despre `argc` și `argv`.

- Unele medii s-ar putea să nu pună în `argv[0]` numele programului. Dacă
  nu e disponibil, `argv[0]` va fi un string gol. N-am văzut niciodată să
  se întâmple asta.

- Specificația e de fapt destul de îngăduitoare cu ce poate face o
  implementare cu `argv` și cu proveniența acelor valori. Dar toate
  sistemele pe care am lucrat funcționează la fel, așa cum am discutat în
  secțiunea asta.

- Poți modifica `argc`, `argv` sau oricare dintre string-urile spre care
  arată `argv`. (Doar nu face acele string-uri mai lungi decât sunt deja!)

- Pe unele sisteme de tip Unix, modificarea string-ului `argv[0]` duce la
  schimbarea rezultatului afișat de `ps`[^3].

  În mod normal, dacă ai un program numit `foo` pe care l-ai rulat cu
  `./foo`, ai putea vedea asta în rezultatul lui `ps`:

  ```text
   4078 tty1     S      0:00 ./foo
  ```

  Dar dacă modifici `argv[0]` așa, având grijă ca noul string `"Hi!  "` să
  aibă aceeași lungime ca vechiul `"./foo"`:

  ```c
  strcpy(argv[0], "Hi!  ");
  ```

  și apoi rulezi `ps` cât timp programul `./foo` încă rulează, vom vedea în
  schimb asta:

  ```text
   4079 tty1     S      0:00 Hi!  
  ```

  Acest comportament nu e în specificație și depinde foarte mult de sistem.

## 18.2 Codul de ieșire {#182-exit-status}

Ai observat că semnăturile funcției `main()` o arată returnând tipul
`int`? Despre ce e vorba? Are legătură cu ceva numit *codul de ieșire*
(exit status), un întreg care poate fi returnat programului care l-a
lansat pe al tău, ca să-l anunțe cum au mers lucrurile.

Ei bine, în C un program se poate termina în mai multe feluri, inclusiv
făcând `return` din `main()` sau apelând una dintre variantele lui
`exit()`.

Toate aceste metode acceptă un `int` ca argument.

Paranteză: ai văzut că, practic în toate exemplele mele, deși `main()` ar
trebui să returneze un `int`, eu nu fac de fapt `return` la nimic? În orice
altă funcție asta ar fi ilegal, dar în C există un caz special: dacă
execuția ajunge la sfârșitul lui `main()` fără să găsească un `return`, se
face automat un `return 0`.

Dar ce înseamnă `0`? Ce alte numere putem pune acolo? Și cum sunt folosite?

Specificația e și clară, și vagă în privința asta, cum se întâmplă des.
Clară pentru că spune exact ce poți face, dar vagă pentru că nici nu
limitează lucrurile în mod special.

Nu ne rămâne decât să *mergem înainte* și să ne dăm seama!

Hai să facem un pic de
[Inception](https://en.wikipedia.org/wiki/Inception)[^4]: se pare că, atunci
când îți rulezi programul, *îl rulezi dintr-un alt program*.

De obicei, acest alt program e un fel de
[shell](https://en.wikipedia.org/wiki/Shell_(computing))[^5], care nu face
mare lucru de unul singur, în afară de a lansa alte programe.

Dar ăsta e un proces în mai multe etape, care se vede mai ales în
shell-urile din linia de comandă:

1.  Shell-ul îți lansează programul
2.  De obicei, shell-ul adoarme (la shell-urile din linia de comandă)
3.  Programul tău rulează
4.  Programul tău se termină
5.  Shell-ul se trezește și așteaptă o altă comandă

Acum, între pașii 4 și 5 are loc o mică comunicare: programul poate
returna o *valoare de stare* pe care shell-ul o poate interoga. De obicei,
această valoare e folosită ca să arate succesul sau eșecul programului tău
și, dacă e un eșec, ce fel de eșec.

Această valoare e cea pe care am tot returnat-o cu `return` din `main()`.
Asta e starea.

Ei bine, specificația C permite două valori de stare diferite, care au
nume de macro-uri definite în `<stdlib.h>`:

| Stare | Descriere |
| --- | --- |
| `EXIT_SUCCESS` sau `0` | Programul s-a terminat cu succes. |
| `EXIT_FAILURE` | Programul s-a terminat cu o eroare. |

Hai să scriem un program scurt care înmulțește două numere din linia de
comandă. Vom cere să specifici exact două valori. Dacă nu o faci, vom
afișa un mesaj de eroare și vom ieși cu o stare de eroare.

```c numbers
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char **argv)
{
    if (argc != 3) {
        printf("usage: mult x y\n");
        return EXIT_FAILURE;   // Indicate to shell that it didn't work
    }

    printf("%d\n", atoi(argv[1]) * atoi(argv[2]));

    return 0;  // same as EXIT_SUCCESS, everything was good.
}
```

Acum, dacă încercăm să-l rulăm, obținem efectul așteptat, până când
specificăm exact numărul potrivit de argumente din linia de comandă:

```shell
$ ./mult
usage: mult x y

$ ./mult 3 4 5
usage: mult x y

$ ./mult 3 4
12
```

Dar asta nu ne arată de fapt codul de ieșire pe care l-am returnat, nu?
Totuși, putem face shell-ul să-l afișeze. Presupunând că rulezi Bash sau
alt shell POSIX, poți folosi `echo $?` ca să-l vezi[^6].

Hai să încercăm:

```shell
$ ./mult
usage: mult x y
$ echo $?
1

$ ./mult 3 4 5
usage: mult x y
$ echo $?
1

$ ./mult 3 4
12
$ echo $?
0
```

Interesant! Vedem că, pe sistemul meu, `EXIT_FAILURE` e `1`. Specificația
nu spune asta explicit, așa că ar putea fi orice număr. Dar încearcă;
probabil e `1` și pe sistemul tău.

### 18.2.1 Alte valori ale codului de ieșire {#1821-other-exit-status-values}

Starea `0` înseamnă fără îndoială succes, dar ce-i cu toți ceilalți
întregi, chiar și cu cei negativi?

Aici ieșim din specificația C și intrăm în tărâmul Unix. În general, în
timp ce `0` înseamnă succes, un număr pozitiv diferit de zero înseamnă
eșec. Așa că poți avea un singur fel de succes și mai multe feluri de
eșec. Bash spune că codul de ieșire ar trebui să fie între 0 și 255, deși
o serie de coduri sunt rezervate.

Pe scurt, dacă vrei să indici coduri de ieșire diferite pentru erori
într-un mediu Unix, poți începe cu `1` și să urci de acolo.

Pe Linux, dacă încerci un cod în afara intervalului 0-255, se va face un
AND pe biți între cod și `0xff`, ceea ce practic îl aduce în acel interval.

Poți scrie scripturi de shell care să folosească mai târziu aceste coduri
de stare ca să decidă ce să facă mai departe.

## 18.3 Variabile de mediu {#183-environment-variables}

Înainte să intru în asta, trebuie să te avertizez că C nu specifică ce e
o variabilă de mediu. Așa că o să descriu sistemul de variabile de mediu
care funcționează pe toate platformele importante pe care le cunosc.

Practic, mediul e programul care îți va rula programul, de exemplu shell-ul
bash. Și s-ar putea să aibă definite niște variabile bash. În caz că nu
știai, shell-ul își poate face propriile variabile. Fiecare shell e
diferit, dar în bash poți scrie pur și simplu `set` și ți le va arăta pe
toate.

Iată un fragment din cele 61 de variabile definite în shell-ul meu bash:

```text
HISTFILE=/home/beej/.bash_history
HISTFILESIZE=500
HISTSIZE=500
HOME=/home/beej
HOSTNAME=FBILAPTOP
HOSTTYPE=x86_64
IFS=$' \t\n'
```

Observă că sunt sub formă de perechi cheie/valoare. De exemplu, o cheie e
`HOSTTYPE`, iar valoarea ei e `x86_64`. Din perspectiva lui C, toate
valorile sunt string-uri, chiar dacă sunt numere[^7].

Deci, *în fine*! Pe scurt, se pot obține aceste valori din interiorul
programului tău C.

Hai să scriem un program care folosește funcția standard `getenv()` ca să
caute o valoare pe care ai setat-o în shell.

`getenv()` va returna un pointer către string-ul cu valoarea sau, altfel,
`NULL` dacă variabila de mediu nu există.

```c numbers
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *val = getenv("FROTZ");  // Try to get the value

    // Check to make sure it exists
    if (val == NULL) {
        printf("Cannot find the FROTZ environment variable\n");
        return EXIT_FAILURE;
    }

    printf("Value: %s\n", val);
}
```

Dacă îl rulez direct, primesc asta:

```shell
$ ./foo
Cannot find the FROTZ environment variable
```

ceea ce are sens, pentru că încă n-am setat-o.

În bash, o pot seta la ceva cu[^8]:

```shell
$ export FROTZ="C is awesome!"
```

Apoi, dacă îl rulez, primesc:

```shell
$ ./foo
Value: C is awesome!
```

Așa poți pune date în variabile de mediu, iar apoi le poți lua în codul tău
C și îți poți modifica comportamentul în funcție de ele.

### 18.3.1 Setarea variabilelor de mediu {#1831-setting-environment-variables}

Asta nu e standard, dar multe sisteme oferă moduri de a seta variabile de
mediu.

Dacă ești pe un sistem de tip Unix, caută documentația pentru `putenv()`, `setenv()` și `unsetenv()`. Pe Windows, vezi `_putenv()`.

### 18.3.2 Variabile de mediu alternative pe sistemele de tip Unix {#1832-unix-like-alternative-environment-variables}

Dacă ești pe un sistem de tip Unix, sunt șanse mari să ai încă vreo două
moduri de a ajunge la variabilele de mediu. Reține că, deși specificația
menționează asta ca pe o extensie des întâlnită, nu face cu adevărat parte
din standardul C. Face însă parte din standardul POSIX.

Unul dintre ele e o variabilă numită `environ`, care trebuie declarată
așa:

```c
extern char **environ;
```

E un array de string-uri terminat cu un pointer `NULL`.

Ar trebui s-o declari tu înainte s-o folosești, sau s-ar putea s-o găsești
în fișierul header nestandard `<unistd.h>`.

Fiecare string are forma `"key=value"`, așa că va trebui să-l împarți și
să-l analizezi singur dacă vrei să scoți cheile și valorile.

Iată un exemplu care parcurge și afișează variabilele de mediu în două
feluri diferite:

```c numbers
#include <stdio.h>

extern char **environ;  // MUST be extern AND named "environ"

int main(void)
{
    for (char **p = environ; *p != NULL; p++) {
        printf("%s\n", *p);
    }

    // Or you could do this:
    for (int i = 0; environ[i] != NULL; i++) {
        printf("%s\n", environ[i]);
    }
}
```

Pentru o grămadă de rezultate care arată așa:

```text
SHELL=/bin/bash
COLORTERM=truecolor
TERM_PROGRAM_VERSION=1.53.2
LOGNAME=beej
HOME=/home/beej
... etc ...
```

Folosește `getenv()` dacă se poate, pentru că e mai portabil. Dar dacă
trebuie să iterezi prin variabilele de mediu, s-ar putea ca `environ` să
fie calea de urmat.

Un alt mod nestandard de a obține variabilele de mediu e ca parametru al
lui `main()`. Funcționează cam la fel, dar scapi de nevoia de a adăuga
variabila ta `extern` `environ`. [Nici măcar specificația POSIX nu
suportă
asta](https://pubs.opengroup.org/onlinepubs/9699919799/functions/exec.html)[^9],
din câte îmi dau seama, dar e des întâlnit în tărâmul Unix.

```c numbers
#include <stdio.h>

int main(int argc, char **argv, char **env)  // <-- env!
{
    (void)argc; (void)argv;  // Suppress unused warnings

    for (char **p = env; *p != NULL; p++) {
        printf("%s\n", *p);
    }

    // Or you could do this:
    for (int i = 0; env[i] != NULL; i++) {
        printf("%s\n", env[i]);
    }
}
```

Exact ca folosirea lui `environ`, dar *și mai puțin portabil*. E bine să ai
obiective.

[^1]: Istoric vorbind, programele MS-DOS și Windows făceau asta altfel decât
    Unix. În Unix, shell-ul *expanda* wildcard-ul în toate fișierele
    potrivite înainte ca programul tău să-l vadă, în timp ce variantele
    Microsoft transmiteau expresia cu wildcard programului, ca s-o trateze
    el. În orice caz, există argumente care îi sunt transmise programului.

[^2]: Cum sunt doar nume obișnuite de parametri, nu trebuie neapărat să le
    numești `argc` și `argv`. Dar e atât de idiomatic să folosești aceste
    nume încât, dacă devii creativ, ceilalți programatori C chiar se vor
    uita la tine cu ochi bănuitori!

[^3]: `ps`, Process Status, e o comandă Unix care arată ce procese rulează
    în momentul ăsta.

[^4]: <https://en.wikipedia.org/wiki/Inception>

[^5]: <https://en.wikipedia.org/wiki/Shell_(computing)>

[^6]: În `cmd.exe` din Windows, scrie `echo %errorlevel%`. În PowerShell,
    scrie `$LastExitCode`.

[^7]: Dacă ai nevoie de o valoare numerică, convertește string-ul cu ceva
    de genul `atoi()` sau `strtol()`.

[^8]: În CMD.EXE din Windows, folosește `set FROTZ=value`. În PowerShell, folosește `$Env:FROTZ=value`.

[^9]: <https://pubs.opengroup.org/onlinepubs/9699919799/functions/exec.html>
