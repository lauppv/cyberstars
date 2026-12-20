# 21 Caractere și string-uri II {#21-characters-and-strings-ii}

Am vorbit despre cum tipurile `char` sunt de fapt doar niște tipuri întregi
mici… dar la fel e și cu un caracter între apostrofuri.

În schimb, un string între ghilimele duble e de tipul `const char *`.

Se pare că mai există câteva tipuri de string-uri și de caractere, iar
ele duc într-una dintre cele mai faimoase vizuini de iepure din limbaj:
toată povestea cu multibyte/wide/Unicode/localizare.

O să tragem cu ochiul în vizuina aia, dar n-o să intrăm. …Încă!

## 21.1 Secvențe escape {#211-escape-sequences}

Suntem obișnuiți cu string-uri și caractere cu litere, semne de
punctuație și cifre obișnuite:

```c
char *s = "Hello!";
char t = 'c';
```

Dar dacă vrem acolo niște caractere speciale pe care nu le putem scrie de
la tastatură pentru că nu există pe ea (de exemplu „€”), sau chiar dacă
vrem un caracter care e un apostrof? Evident, nu putem face asta:

```c
char t = ''';
```

Ca să facem astfel de lucruri, folosim ceva numit *secvențe escape*
(escape sequences). Acestea sunt caracterul backslash (`\`) urmat de un alt
caracter. Cele două (sau mai multe) caractere au împreună un sens special.

Pentru exemplul nostru cu apostroful, putem pune un escape (adică `\`) în
fața apostrofului din mijloc ca să rezolvăm problema:

```c
char t = '\'';
```

Acum C știe că `\'` înseamnă doar un apostrof obișnuit pe care vrem să-l
afișăm, nu sfârșitul secvenței de caractere.

În contextul ăsta poți spune fie „backslash”, fie „escape” („escapează
apostroful ăla”), iar programatorii C vor ști despre ce vorbești. De
asemenea, „escape” în contextul ăsta e altceva decât tasta `Esc` sau codul
ASCII `ESC`.

### 21.1.1 Secvențe escape folosite des {#2111-frequently-used-escapes}

După umila mea părere, aceste caractere escape alcătuiesc 99,2%[^1] din
toate secvențele escape.

| Cod | Descriere |
| --- | --- |
| `\n` | Caracterul de linie nouă – la afișare, rezultatul care urmează continuă pe linia următoare |
| `\'` | Apostrof – folosit pentru o constantă caracter apostrof |
| `\"` | Ghilimele duble – folosit pentru ghilimele duble într-un literal string |
| `\\` | Backslash – folosit pentru un `\` propriu-zis într-un string sau caracter |

Iată câteva exemple de secvențe escape și ce afișează ele.

```c
printf("Use \\n for newline\n");  // Use \n for newline
printf("Say \"hello\"!\n");       // Say "hello"!
printf("%c\n", '\'');             // '
```

### 21.1.2 Secvențe escape folosite rar {#2112-rarely-used-escapes}

Dar există mai multe secvențe escape! Doar că pe astea nu le vezi la fel de
des.

| Cod | Descriere |
| --- | --- |
| `\a` | Alertă. Face terminalul să scoată un sunet sau să clipească, sau amândouă! |
| `\b` | Backspace. Mută cursorul înapoi cu un caracter. Nu șterge caracterul. |
| `\f` | Formfeed (avans de pagină). Trece la „pagina” următoare, dar asta nu mai are prea mult sens azi. Pe sistemul meu, se comportă ca `\v`. |
| `\r` | Return (întoarcere de car). Mută la începutul aceleiași linii. |
| `\t` | Tab orizontal. Mută la următorul tab stop orizontal. Pe mașina mea se aliniază pe coloane multiple de 8, dar la tine poate fi altfel (YMMV). |
| `\v` | Tab vertical. Mută la următorul tab stop vertical. Pe mașina mea, mută la aceeași coloană de pe linia următoare. |
| `\?` | Semnul întrebării propriu-zis. Uneori ai nevoie de el ca să eviți trigrafele, cum se vede mai jos. |

#### 21.1.2.1 Actualizări de stare pe o singură linie {#21121-single-line-status-updates}

Un caz de folosire pentru `\b` sau `\r` e afișarea unor actualizări de
stare care apar pe aceeași linie de pe ecran și nu fac afișajul să
deruleze. Iată un exemplu care face o numărătoare inversă de la 10. (Dacă
compilatorul tău nu suportă thread-uri, poți folosi funcția POSIX
nestandard `sleep()` din `<unistd.h>` – dacă nu ești pe un sistem de tip
Unix, caută numele platformei tale și `sleep` ca să găsești echivalentul.)

```c numbers
#include <stdio.h>
#include <threads.h>

int main(void)
{
    for (int i = 10; i >= 0; i--) {
        printf("\rT minus %d second%s... \b", i, i != 1? "s": "");

        fflush(stdout);  // Force output to update

        // Sleep for 1 second
        thrd_sleep(&(struct timespec){.tv_sec=1}, NULL);
    }

    printf("\rLiftoff!             \n");
}
```

Pe linia 7 se întâmplă destul de multe lucruri. În primul rând, începem cu
un `\r` ca să ajungem la începutul liniei curente, apoi scriem peste ce e
acolo valoarea curentă a numărătorii inverse. (Acolo e și un operator
ternar, ca să ne asigurăm că afișăm `1 second` în loc de `1 seconds`.)

De asemenea, după `...` e un spațiu. E acolo ca să scriem cum trebuie
peste ultimul `.` când `i` scade de la `10` la `9` și textul devine cu o
coloană mai îngust. Încearcă fără spațiu ca să vezi ce vreau să spun.

Și încheiem cu un `\b`, ca să ne întoarcem peste acel spațiu, astfel încât
cursorul să stea exact la capătul liniei, într-un mod plăcut ochiului.

Observă că și linia 15 are o grămadă de spații la sfârșit, ca să scrie
peste caracterele rămase acolo de la numărătoarea inversă.

În sfârșit, avem acolo un `fflush(stdout)` ciudat, orice ar însemna asta.
Răspunsul scurt e că majoritatea terminalelor au implicit *buffer pe
linie* (line buffered), adică nu afișează de fapt nimic până nu întâlnesc
un caracter de linie nouă. Cum noi nu avem o linie nouă (avem doar `\r`),
fără linia asta programul ar sta pur și simplu acolo până la `Liftoff!` și
apoi ar afișa totul dintr-odată. `fflush()` trece peste acest comportament
și forțează afișarea să aibă loc *chiar acum*.

#### 21.1.2.2 Semnul întrebării escapat {#21122-the-question-mark-escape}

De ce să ne mai batem capul cu asta? La urma urmei, asta merge foarte
bine:

```c
printf("Doesn't it?\n");
```

Și merge foarte bine și cu escape:

```c
printf("Doesn't it\?\n");   // Note \?
```

Atunci care e rostul??!

Hai să fim mai apăsați, cu încă un semn de întrebare și un semn de
exclamare:

```c
printf("Doesn't it??!\n");
```

Când compilez asta, primesc avertismentul ăsta:

```shell
foo.c: In function ‘main’:
foo.c:5:23: warning: trigraph ??! converted to | [-Wtrigraphs]
    5 |     printf("Doesn't it??!\n");
      |    
```

Iar rularea dă rezultatul ăsta neașteptat:

```text
Doesn't it|
```

Deci *trigrafe* (trigraphs)? Ce naiba mai e și asta??!

Sunt sigur că ne vom întoarce mai târziu în acest colț prăfuit al
limbajului, dar pe scurt: compilatorul caută anumite grupuri de câte trei
caractere care încep cu `??` și pune alte caractere în locul lor. Așa că,
dacă ești pe un terminal antic care nu are simbolul pipe (`|`) pe
tastatură, poți scrie în schimb `??!`.

Poți repara asta escapând al doilea semn de întrebare, așa:

```c
printf("Doesn't it?\?!\n");
```

Și atunci se compilează și merge cum te-ai aștepta.

În ziua de azi, desigur, nimeni nu mai folosește trigrafe. Dar acel `??!`
mai apare uneori, dacă te hotărăști să-l folosești într-un string ca să
dai emfază.

### 21.1.3 Secvențe escape numerice {#2113-numeric-escapes}

Pe lângă astea, există moduri de a specifica constante numerice sau alte
valori de caractere în interiorul string-urilor sau al constantelor
caracter.

Dacă știi reprezentarea în octal sau în hexazecimal a unui byte, o poți
include într-un string sau într-o constantă caracter.

Tabelul următor are numere de exemplu, dar se pot folosi orice numere în
hexazecimal sau în octal. Completează cu zerouri la început, dacă e
nevoie, ca să ai numărul corect de cifre.

| Cod | Descriere |
| --- | --- |
| `\123` | Inserează byte-ul cu valoarea în octal `123`, exact 3 cifre. |
| `\x4D` | Inserează byte-ul cu valoarea în hexazecimal `4D`, 2 cifre. |
| `\u2620` | Inserează caracterul Unicode cu codul (code point) în hexazecimal `2620`, 4 cifre. |
| `\U0001243F` | Inserează caracterul Unicode cu codul (code point) în hexazecimal `1243F`, 8 cifre. |

Iată un exemplu cu notația în octal, mai rar folosită, ca să reprezentăm
litera `B` între `A` și `C`. În mod normal, asta s-ar folosi pentru un fel
de caracter special care nu se poate afișa, dar avem alte moduri de a face
asta, mai jos, iar aici e doar o demonstrație a notației în octal:

```c
printf("A\102C\n");  // 102 is `B` in ASCII/UTF-8
```

Observă că, atunci când îl incluzi așa, numărul în octal nu are un zero în
față. Dar trebuie să aibă trei caractere, așa că, dacă e nevoie,
completează cu zerouri la început.

Dar în ziua de azi mult mai des se folosesc constantele în hexazecimal.
Iată o demonstrație pe care n-ar trebui s-o folosești, dar care arată cum
inserezi într-un string byte-urile UTF-8 0xE2, 0x80 și 0xA2, care corespund
caracterului Unicode „bullet” (bulină, •).

```c
printf("\xE2\x80\xA2 Bullet 1\n");
printf("\xE2\x80\xA2 Bullet 2\n");
printf("\xE2\x80\xA2 Bullet 3\n");
```

Produce următorul rezultat, dacă ești pe o consolă UTF-8 (sau, dacă nu
ești, probabil niște gunoaie):

```text
• Bullet 1
• Bullet 2
• Bullet 3
```

Dar ăsta e un mod jalnic de a lucra cu Unicode. Poți folosi secvențele
escape `\u` (16 biți) sau `\U` (32 de biți) ca să te referi direct la
caracterul Unicode prin numărul codului său (code point). Bulina e `2022`
(hexazecimal) în Unicode, așa că poți face asta și obții rezultate mai
portabile:

```c
printf("\u2022 Bullet 1\n");
printf("\u2022 Bullet 2\n");
printf("\u2022 Bullet 3\n");
```

Ai grijă să completezi `\u` cu destule zerouri la început ca să ajungi la
patru caractere, iar `\U` cu destule ca să ajungi la opt.

De exemplu, bulina ar putea fi scrisă cu `\U` și patru zerouri la început:

```c
printf("\U00002022 Bullet 1\n");
```

Dar cine are timp să fie atât de vorbăreț?

[^1]: Tocmai am inventat numărul ăsta, dar probabil nu e departe de adevăr
