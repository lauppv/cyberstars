# 31 `goto` {#31-goto}

Instrucțiunea `goto` e venerată de toată lumea și poate fi prezentată aici fără
nicio contestare.

Glumesc! De-a lungul anilor s-au purtat multe discuții în contradictoriu despre
dacă `goto` e sau nu (de multe ori nu) [considerat
dăunător](https://en.wikipedia.org/wiki/Goto#Criticism)[^1].

În opinia programatorului de față, ar trebui să folosești construcția care duce
la *cel mai bun* cod, ținând cont de mentenanță și de viteză. Iar uneori asta
poate fi `goto`!

În capitolul ăsta o să vedem cum funcționează `goto` în C și apoi o să ne uităm
la câteva dintre cazurile obișnuite în care e folosit[^2].

## 31.1 Un exemplu simplu {#311-a-simple-example}

În exemplul ăsta o să folosim `goto` ca să sărim peste o linie de cod și să
ajungem la o *etichetă* (label). Eticheta e identificatorul care poate fi o țintă
pentru `goto` – se termină cu două puncte (`:`).

```c numbers
#include <stdio.h>

int main(void)
{
    printf("One\n");
    printf("Two\n");

    goto skip_3;

    printf("Three\n");

skip_3:

    printf("Five!\n");
}
```

Ieșirea este:

```text
One
Two
Five!
```

`goto` face ca execuția să sară la eticheta specificată, trecând peste tot ce e
între ele.

Cu `goto` poți sări înainte sau înapoi.

```c
infinite_loop:
    print("Hello, world!\n");
    goto infinite_loop;
```

Etichetele sunt sărite în timpul execuției. Următorul cod va afișa toate cele
trei numere în ordine, exact ca și cum etichetele n-ar fi acolo:

```c
    printf("Zero\n");
label_1:
label_2:
    printf("One\n");
label_3:
    printf("Two\n");
label_4:
    printf("Three\n");
```

Cum ai observat, convenția obișnuită e să aliniezi etichetele de tot în stânga.
Asta face codul mai ușor de citit, pentru că cine citește poate găsi rapid
destinația.

Etichetele au *domeniu de vizibilitate de funcție* (function scope).
Adică, oricât de adânc ar apărea în blocuri, tot poți face `goto` la ele de
oriunde din funcție.

Mai înseamnă și că poți face `goto` doar la etichetele care sunt în aceeași
funcție cu `goto`-ul însuși. Etichetele din alte funcții sunt în afara
domeniului de vizibilitate din perspectiva lui `goto`. Și înseamnă că poți folosi
același nume de etichetă în două funcții – doar că nu poți folosi același nume
de etichetă de două ori în aceeași funcție.

## 31.2 `continue` cu etichetă {#312-labeled-continue}

În unele limbaje chiar poți specifica o etichetă pentru o instrucțiune
`continue`. C nu permite asta, dar poți folosi ușor `goto` în locul ei.

Ca să arăt problema, uită-te la `continue` în bucla asta imbricată:

```c
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        printf("%d, %d\n", i, j);
        continue;   // Always goes to next j
    }
}
```

Cum vedem, `continue`-ul ăla, ca toate `continue`-urile, trece la următoarea
iterație a celei mai apropiate bucle care îl conține. Ce facem dacă vrem să
facem `continue` în bucla de un nivel mai afară, bucla cu `i`?

Ei bine, putem face `break` ca să ne întoarcem în bucla exterioară, nu?

```c
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        printf("%d, %d\n", i, j);
        break;     // Gets us to the next iteration of i
    }
}
```

Asta ne rezolvă două niveluri de bucle imbricate. Dar, dacă mai imbricăm o
buclă, am rămas fără variante. Ce facem în cazul ăsta, în care n-avem nicio
instrucțiune care să ne scoată la următoarea iterație a lui `i`?

```c
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        for (int k = 0; k < 3; k++) {
            printf("%d, %d, %d\n", i, j, k);

            continue;  // Gets us to the next iteration of k
            break;     // Gets us to the next iteration of j
            ????;      // Gets us to the next iteration of i???

        }
    }
}
```

Instrucțiunea `goto` ne oferă o cale!

```c
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            for (int k = 0; k < 3; k++) {
                printf("%d, %d, %d\n", i, j, k);

                goto continue_i;   // Now continuing the i loop!!
            }
        }
continue_i: ;
    }
```

Avem un `;` la final acolo – asta pentru că nu poți avea o etichetă care arată
pur și simplu spre finalul unei instrucțiuni compuse (sau înaintea unei
declarații de variabilă).

## 31.3 Cum ieși în grabă {#313-bailing-out}

Când ești super adânc imbricat în mijlocul unui cod, poți folosi `goto` ca să ieși
de acolo într-un mod care e de multe ori mai curat decât să imbrici și mai multe
`if`-uri și să folosești variabile flag.

```c
    // Pseudocode

    for(...) {
        for (...) {
            while (...) {
                do {
                    if (some_error_condition)
                        goto bail;

                } while(...);
            }
        }
    }

bail:
    // Cleanup here
```

Fără `goto`, ar trebui să verifici un flag de eroare în toate buclele ca să ieși
de tot.

## 31.4 `break` cu etichetă {#314-labeled-break}

E o situație foarte asemănătoare cu felul în care `continue` continuă doar bucla
cea mai interioară. Și `break` iese doar din bucla cea mai interioară.

```c
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d, %d\n", i, j);
            break;   // Only breaks out of the j loop
        }
    }

    printf("Done!\n");
```

Dar putem folosi `goto` ca să ieșim mai departe:

```c
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d, %d\n", i, j);
            goto break_i;   // Now breaking out of the i loop!
        }
    }

break_i:

    printf("Done!\n");
```

## 31.5 Curățenie pe mai multe niveluri {#315-multi-level-cleanup}

Dacă apelezi mai multe funcții ca să inițializezi mai multe sisteme și una dintre
ele eșuează, ar trebui să le dezinițializezi doar pe cele la care ai ajuns până
atunci.

Hai să facem un exemplu inventat, în care începem să inițializăm sisteme și
verificăm dacă vreunul returnează o eroare (o să folosim `-1` ca să arătăm o
eroare). Dacă unul returnează, trebuie să oprim doar sistemele pe care le-am
inițializat până atunci.

```c
    if (init_system_1() == -1)
        goto shutdown;

    if (init_system_2() == -1)
        goto shutdown_1;

    if (init_system_3() == -1)
        goto shutdown_2;

    if (init_system_4() == -1)
        goto shutdown_3;

    do_main_thing();   // Run our program

    shutdown_system4();

shutdown_3:
    shutdown_system3();

shutdown_2:
    shutdown_system2();

shutdown_1:
    shutdown_system1();

shutdown:
    print("All subsystems shut down.\n");
```

Observă că oprim subsistemele în ordinea inversă celei în care le-am
inițializat. Deci, dacă subsistemul 4 nu reușește să pornească, se vor opri 3, 2
și apoi 1, în ordinea asta.

## 31.6 Optimizarea apelurilor de coadă {#316-tail-call-optimization}

Cam așa ceva. Doar pentru funcții recursive.

Dacă nu știi ce e, [optimizarea apelurilor de coadă (Tail Call Optimization,
TCO)](https://en.wikipedia.org/wiki/Tail_call)[^3] e un mod de a nu irosi spațiu
pe stivă când apelezi alte funcții, în niște condiții foarte specifice. Din
păcate, detaliile depășesc scopul acestui ghid.

Dar, dacă ai o funcție recursivă despre care știi că poate fi optimizată în felul
ăsta, poți folosi tehnica asta. (Reține că nu poți face apeluri de coadă către
alte funcții, din cauza domeniului de vizibilitate de funcție al
etichetelor.)

Hai să facem un exemplu simplu, factorialul.

Iată o versiune recursivă care nu e TCO, dar poate deveni!

```c numbers
#include <stdio.h>
#include <complex.h>

int factorial(int n, int a)
{
    if (n == 0)
        return a;

    return factorial(n - 1, a * n);
}

int main(void)
{
    for (int i = 0; i < 8; i++)
        printf("%d! == %ld\n", i, factorial(i, 1));
}
```

Ca să se întâmple asta, poți înlocui apelul cu doi pași:

1.  Setezi valorile parametrilor la ce ar fi la următorul apel.
2.  Faci `goto` la o etichetă de pe prima linie a funcției.

Hai să încercăm:

```c numbers
#include <stdio.h>

int factorial(int n, int a)
{
tco:  // add this

    if (n == 0)
        return a;

    // replace return by setting new parameter values and
    // goto-ing the beginning of the function

    //return factorial(n - 1, a * n);

    int next_n = n - 1;  // See how these match up with
    int next_a = a * n;  // the recursive arguments, above?

    n = next_n;   // Set the parameters to the new values
    a = next_a;

    goto tco;   // And repeat!
}

int main(void)
{
    for (int i = 0; i < 8; i++)
        printf("%d! == %d\n", i, factorial(i, 1));
}
```

Am folosit mai sus variabile temporare ca să setez următoarele valori ale
parametrilor înainte să sar la începutul funcției. Vezi cum corespund
argumentelor recursive care erau în apelul recursiv?

Acum, de ce să folosesc variabile temporare? Puteam să fac așa:

```c
    a *= n;
    n -= 1;

    goto tco;
```

și chiar merge perfect. Dar, dacă inversez din neatenție cele două linii de cod:

```c
    n -= 1;  // BAD NEWS
    a *= n;
```

– acum avem probleme. Am modificat `n` înainte să-l folosim ca să-l modificăm pe
`a`. Asta e Rău, pentru că nu așa funcționează lucrurile când apelezi recursiv.
Folosirea variabilelor temporare evită problema asta chiar dacă nu stai cu ochii
pe ea. Și oricum, compilatorul probabil le elimină prin optimizare.

## 31.7 Cum repornești apelurile de sistem întrerupte {#317-restarting-interrupted-system-calls}

Asta e în afara specificației, dar se vede des pe sistemele de tip Unix.

Anumite apeluri de sistem care durează mult pot returna o eroare dacă sunt
întrerupte de un semnal, iar `errno` va fi setat la `EINTR` ca să arate că
apelul de sistem (syscall) mergea bine; doar a fost întrerupt.

În cazurile astea, e foarte des întâlnit ca programatorul să vrea să repornească
apelul și să-l încerce din nou.

```c
retry:
    byte_count = read(0, buf, sizeof(buf) - 1);  // Unix read() syscall

    if (byte_count == -1) {            // An error occurred...
        if (errno == EINTR) {          // But it was just interrupted
            printf("Restarting...\n");
            goto retry;
        }
```

Multe sisteme de tip Unix au un flag `SA_RESTART` pe care îl poți da lui
`sigaction()` ca să ceri sistemului de operare să repornească automat orice
apel de sistem lent, în loc să eșueze cu `EINTR`.

Din nou, asta e specific Unix și e în afara standardului C.

Asta fiind zis, poți folosi o tehnică asemănătoare oricând trebuie repornită
vreo funcție.

## 31.8 `goto` și preempțiunea thread-urilor {#318-goto-and-thread-preemption}

Exemplul ăsta e luat direct din [*Operating Systems: Three Easy
Pieces*](http://www.ostep.org/), o altă carte excelentă, a unor autori care
gândesc la fel și care cred și ei că o carte de calitate ar trebui să poată fi
descărcată gratuit. Nu că aș avea eu păreri, sau ceva.

```c
retry:

    pthread_mutex_lock(L1);

    if (pthread_mutex_trylock(L2) != 0) {
        pthread_mutex_unlock(L1);
        goto retry;
    }

    save_the_day();

    pthread_mutex_unlock(L2);
    pthread_mutex_unlock(L1);
```

Acolo thread-ul obține fericit mutex-ul `L1`, dar apoi s-ar putea să nu reușească
să obțină a doua resursă, păzită de mutex-ul `L2` (dacă o ține, să zicem, alt
thread necooperant). Dacă thread-ul nostru nu poate obține lock-ul `L2`,
deblochează `L1` și apoi folosește `goto` ca să reîncerce curat.

Sperăm că thread-ul nostru eroic reușește în cele din urmă să obțină ambele
mutex-uri și să salveze situația, evitând tot timpul malefica situație de
deadlock.

## 31.9 `goto` și domeniul de vizibilitate al variabilelor {#319-goto-and-variable-scope}

Am văzut deja că etichetele au domeniu de vizibilitate de funcție, dar
se pot întâmpla lucruri ciudate dacă sărim peste inițializarea vreunei
variabile.

Uită-te la exemplul ăsta, în care sărim dintr-un loc unde variabila `x` e în
afara domeniului ei de vizibilitate în mijlocul domeniului ei de vizibilitate
(în bloc).

```c
    goto label;

    {
        int x = 12345;

label:
        printf("%d\n", x);
    }
```

Asta se compilează și rulează, dar îmi dă un avertisment:

```text
warning: ‘x’ is used uninitialized in this function
```

Și apoi afișează `0` când îl rulez (la tine poate fi altfel).

Practic, ce s-a întâmplat e că am sărit în domeniul de vizibilitate al lui `x`
(așa că era OK să-l folosim în `printf()`), dar am sărit peste linia care îl
inițializa de fapt la `12345`. Așa că valoarea era nedeterminată.

Soluția e, desigur, să muți cumva inițializarea *după* etichetă.

```c
    goto label;

    {
        int x;

label:
        x = 12345;
        printf("%d\n", x);
    }
```

Hai să ne uităm la încă un exemplu.

```c
    {
        int x = 10;

label:

        printf("%d\n", x);
    }

    goto label;
```

Ce se întâmplă aici?

Prima dată când trecem prin bloc, e totul în regulă. `x` e `10` și asta se
afișează.

Dar după `goto` sărim în domeniul de vizibilitate al lui `x`, însă trecând de
inițializarea lui. Ceea ce înseamnă că îl putem afișa în continuare, dar valoarea
e nedeterminată (pentru că nu a fost reinițializat).

Pe mașina mea afișează iar `10` (la infinit), dar asta e doar noroc. Ar putea
afișa orice valoare după `goto`, pentru că `x` nu e inițializat.

## 31.10 `goto` și array-urile de lungime variabilă {#3110-goto-and-variable-length-arrays}

Când vine vorba de VLA-uri și `goto`, există o singură regulă: nu poți sări din
afara domeniului de vizibilitate al unui VLA în domeniul de vizibilitate al acelui
VLA.

Dacă încerc să fac asta:

```c
    int x = 10;

    goto label;

    {
        int v[x];

label:

        printf("Hi!\n");
    }
```

primesc o eroare:

```text
error: jump into scope of identifier with variably modified type
```

Poți sări înaintea declarației VLA-ului, așa:

```c
    int x = 10;

    goto label;

    {
label:  ;
        int v[x];

        printf("Hi!\n");
    }
```

Pentru că așa VLA-ul e alocat cum trebuie înainte de inevitabila lui dealocare,
odată ce iese din domeniul de vizibilitate.

[^1]: <https://en.wikipedia.org/wiki/Goto#Criticism>

[^2]: Aș vrea să subliniez că
    folosirea lui `goto` în toate cazurile astea poate fi evitată. Poți folosi
    variabile și bucle în locul lui. Doar că unii oameni cred că `goto` produce
    *cel mai bun* cod în situațiile astea.

[^3]: <https://en.wikipedia.org/wiki/Tail_call>
