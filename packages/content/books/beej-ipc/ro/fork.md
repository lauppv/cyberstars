# 2 O introducere în `fork()` {#2-a-fork-primer}

„Fork”, pe lângă faptul că e unul dintre acele cuvinte care încep să
pară foarte ciudate după ce le-ai scris de mai multe ori, se referă la
felul în care Unix creează procese noi. Documentul ăsta îți dă o
introducere rapidă și fără pretenții în `fork()`, pentru că apelul ăsta
de sistem o să apară și în alte documente despre IPC. Dacă știi deja
totul despre `fork()`, poți la fel de bine să sari peste documentul ăsta.

## 2.1 „Căutați Defileul Primejdiei Veșnice” („Seek ye the Gorge of Eternal Peril”) {#21-seek-ye-the-gorge-of-eternal-peril}

Poți să te gândești la `fork()` ca la un bilet spre putere. Puterea, la
rândul ei, poate fi uneori un bilet spre distrugere. Așa că ar trebui să
fii atent când te joci cu `fork()` pe sistemul tău, mai ales când lumea
trage tare la proiectele de semestru aproape întârziate și e gata să
pulverizeze primul organism care blochează sistemul. Nu e vorba că n-ar
trebui să te joci niciodată cu `fork()`, doar că trebuie să fii prudent.
E cam ca înghițitul de săbii: dacă ești atent, n-o să-ți scoți singur
mațele.

Pentru că încă ești aici, cred că ar fi bine să-ți dau ce ți-am promis.
Cum spuneam, `fork()` e felul în care Unix pornește procese noi. Pe
scurt, funcționează așa: procesul părinte (cel care există deja) face
`fork()` și obține un proces copil (cel nou). Procesul copil primește o
*copie* a datelor părintelui. *Voila!* Ai două procese acolo unde era
doar unul!

Bineînțeles, sunt tot felul de capcane de care trebuie să ții cont când
faci `fork()` la procese, altfel administratorul de sistem o să se
enerveze pe tine când umpli tabela de procese a sistemului și trebuie să
apese butonul de reset al mașinii.

Mai întâi, ar trebui să știi câte ceva despre cum se comportă procesele
în Unix. Când un proces moare, nu dispare chiar de tot. E mort, deci nu
mai rulează, dar o mică rămășiță stă și așteaptă să fie ridicată de
procesul părinte. Rămășița asta conține valoarea returnată de procesul
copil și alte mărunțișuri. Așa că, după ce un proces părinte face
`fork()` la un proces copil, trebuie să facă `wait()` (sau `waitpid()`)
ca să aștepte ieșirea copilului. Tocmai acest `wait()` face ca toate
rămășițele copilului să dispară.

Firește, există o excepție de la regula de mai sus: părintele poate
ignora semnalul `SIGCHLD` (`SIGCLD` pe unele sisteme mai vechi) și atunci
nu mai trebuie să facă `wait()`. Se poate face așa (pe sistemele care
suportă asta):

```c
main()
{
    signal(SIGCHLD, SIG_IGN);  /* now I don't have to wait()! */
    .
    .
    fork();fork();fork();  /* Rabbits, rabbits, rabbits! */
```

Acum, când un proces copil moare și nimeni n-a făcut `wait()` pentru el,
o să apară de obicei într-o listă `ps` ca „`<defunct>`”. Rămâne așa până
când părintele face `wait()` pentru el sau până când se ocupă cineva de
el, cum e descris mai jos.

Mai e o regulă pe care trebuie s-o înveți: când părintele moare înainte
să facă `wait()` pentru copil (presupunând că nu ignoră `SIGCHLD`),
copilul primește ca nou părinte procesul `init` (PID 1). Asta nu e o
problemă dacă procesul copil încă trăiește bine și e sub control. Dar
dacă e deja defunct, suntem cam în încurcătură. Vezi tu, părintele
original nu mai poate face `wait()`, pentru că e mort. Și atunci de unde
știe `init` să facă `wait()` pentru aceste *procese zombi*?

Răspunsul: e magie! Ei bine, pe unele sisteme, `init` distruge periodic
toate procesele defuncte care sunt ale lui. Pe alte sisteme, refuză pur
și simplu să devină părintele vreunui proces defunct și le distruge pe
loc. Dacă folosești unul dintre sistemele din prima categorie, ai putea
scrie ușor o buclă care umple tabela de procese cu procese defuncte ale
lui `init`. N-ar fi fericit administratorul tău de sistem?

Misiunea ta: ai grijă ca procesul tău părinte fie să ignore `SIGCHLD`,
fie să facă `wait()` pentru toți copiii cărora le face `fork()`. Mă rog,
nu trebuie *mereu* să faci asta (de exemplu, dacă pornești un daemon sau
ceva de genul ăsta), dar scrie codul cu grijă dacă ești începător la
`fork()`. În rest, simte-te liber să te lansezi în stratosferă.

Pe scurt: copiii devin defuncți până când părintele face `wait()`, în
afară de cazul în care părintele ignoră `SIGCHLD`. Mai mult, copiii (vii
sau defuncți) ai căror părinți mor fără să facă `wait()` pentru ei (tot
presupunând că părintele nu ignoră `SIGCHLD`) devin copiii procesului
`init`, care se ocupă de ei fără menajamente.

## 2.2 „Sunt pregătit psihic! Dă-mi *Butonul*!” {#22-im-mentally-prepared-give-me-the-button}

Bun! Uite un [exemplu](https://beej.us/guide/bgipc/source/examples/fork1.c)[^1] de folosire a lui `fork()`:

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <unistd.h>
#include <sys/types.h>
#include <sys/wait.h>

int main(void)
{
    pid_t pid;
    int rv;

    switch(pid = fork()) {
    case -1:
        perror("fork");  /* something went wrong */
        exit(1);         /* parent exits */

    case 0:
        printf(" CHILD: This is the child process!\n");
        printf(" CHILD: My PID is %d\n", getpid());
        printf(" CHILD: My parent's PID is %d\n", getppid());
        printf(" CHILD: Enter my exit status (make it small): ");
        scanf(" %d", &rv);
        printf(" CHILD: I'm outta here!\n");
        exit(rv);

    default:
        printf("PARENT: This is the parent process!\n");
        printf("PARENT: My PID is %d\n", getpid());
        printf("PARENT: My child's PID is %d\n", pid);
        printf("PARENT: I'm now waiting for my child to exit()...\n");
        wait(&rv);
        printf("PARENT: My child's exit status is: %d\n", WEXITSTATUS(rv));
        printf("PARENT: I'm outta here!\n");
    }

    return 0;
}
```

Sunt o grămadă de lucruri de observat în exemplul ăsta, așa că o să
începem pur și simplu de sus, bine?

`pid_t` e tipul generic pentru procese. În Unix, e un `short`. Așa că
apelez `fork()` și salvez valoarea returnată în variabila `pid`.
`fork()` e simplu, pentru că poate returna doar trei lucruri:

| Valoarea returnată | Descriere |
| :---: | --- |
| `0` | Dacă returnează `0`, tu ești procesul copil. Poți afla PID-ul părintelui apelând `getppid()`. Bineînțeles, îți poți afla propriul PID apelând `getpid()`. |
| `-1` | Dacă returnează `-1`, ceva n-a mers și nu s-a creat niciun copil. Folosește `perror()` ca să vezi ce s-a întâmplat. Probabil ai umplut tabela de procese: dacă te întorci, o să-l vezi pe administratorul de sistem venind spre tine cu un topor de pompier. |
| Orice altceva | Orice altă valoare returnată de `fork()` înseamnă că tu ești părintele, iar valoarea returnată e PID-ul copilului tău. E singurul mod de a afla PID-ul copilului, pentru că nu există un apel `getcpid()` (evident, din cauza relației unu-la-mulți dintre părinți și copii.) |

Când copilul apelează în sfârșit `exit()`, valoarea returnată pe care o
dă ajunge la părinte când acesta face `wait()`. Cum vezi din apelul
`wait()`, intervine o ciudățenie când afișăm valoarea returnată. Ce-i
chestia asta cu `WEXITSTATUS()`, până la urmă? Ei bine, e un macro care
extrage valoarea returnată efectiv de copil din valoarea pe care o
returnează `wait()`. Da, în `int`-ul ăla sunt îngropate mai multe
informații. Te las să le cauți singur.

„Cum”, întrebi tu, „știe `wait()` pe care proces să-l aștepte? Adică,
pentru că părintele poate avea mai mulți copii, pe care îl așteaptă de
fapt `wait()`?” Răspunsul e simplu, prieteni: îl așteaptă pe cel care se
întâmplă să iasă primul. Dacă trebuie neapărat, poți spune exact ce copil
să aștepte apelând `waitpid()` cu PID-ul copilului ca argument.

Încă un lucru interesant de observat în exemplul de mai sus e că atât
părintele, cât și copilul folosesc variabila `rv`. Înseamnă asta că e
partajată între procese? *NU!* Dacă ar fi fost, n-aș mai fi scris toate
chestiile astea despre IPC. *Fiecare proces are propria copie a tuturor
variabilelor.* Se mai copiază și multe alte lucruri, dar va trebui să
citești pagina de manual (`man` page) ca să vezi ce anume.

O ultimă notă despre programul de mai sus: am folosit un switch ca să
tratez `fork()`-ul, și asta nu e chiar tipic. De cele mai multe ori o să
vezi acolo un if; uneori e chiar atât de
scurt:

```c
if (!fork()) {
        printf("I'm the child!\n");
        exit(0);
    } else {
        printf("I'm the parent!\n");
        wait(NULL);
    }
```

A, da: exemplul de mai sus arată și cum să faci `wait()` dacă nu te
interesează ce valoare returnează copilul: îl apelezi pur și simplu cu
`NULL` ca argument.

## 2.3 Rezumat {#23-summary}

Acum știi totul despre puternica funcție `fork()`! E mai utilă decât o
pungă udă cu viermi în majoritatea situațiilor care cer multe calcule,
și îți poți uimi prietenii la petreceri. Pe cuvânt. Încearcă.

[^1]: <https://beej.us/guide/bgipc/source/examples/fork1.c>
