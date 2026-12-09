O școală are o stație meteo veche care își trimite rezultatele ca fișier. De săptămâna trecută, programul care citește fișierul se oprește cu o eroare. Ceva din fișier e greșit, dar când îl deschizi într-un editor de text arată bine: problema nu se vede ca o literă. Programatorii au o unealtă pentru asta, hex dump-ul. El afișează fiecare octet al unui fișier ca număr. Tu vei scrie unul în C.

**Datele de intrare** sunt fișierul însuși. Aici are trei rânduri de text, un rând gol și încă un rând. Între `doi` și `se` este un tab, nu un spațiu:

```text
Salut, CyberStars!
Randul doi	se termina aici.

0123456789ABCDEFGHIJKLMNOPQRSTUV0123456789ABCDEFGHIJKLMNOPQRSTUV
```

**Rezultatul** pentru aceste date, când programul e gata:

```text
00000000  53 61 6c 75 74 2c 20 43  79 62 65 72 53 74 61 72  |Salut, CyberStar|
00000010  73 21 0a 52 61 6e 64 75  6c 20 64 6f 69 09 73 65  |s!.Randul doi.se|
00000020  20 74 65 72 6d 69 6e 61  20 61 69 63 69 2e 0a 0a  | termina aici...|
00000030  30 31 32 33 34 35 36 37  38 39 41 42 43 44 45 46  |0123456789ABCDEF|
00000040  47 48 49 4a 4b 4c 4d 4e  4f 50 51 52 53 54 55 56  |GHIJKLMNOPQRSTUV|
00000050  30 31 32 33 34 35 36 37  38 39 41 42 43 44 45 46  |0123456789ABCDEF|
00000060  47 48 49 4a 4b 4c 4d 4e  4f 50 51 52 53 54 55 56  |GHIJKLMNOPQRSTUV|
00000070  0a                                                |.|
00000071

Octeti: 113 (litere: 81, cifre: 20, spatii: 4, randuri noi: 4, altele: 4)
Octetul cel mai des: 61 'a', aparitii: 5
```

Fiecare rând al dump-ului are trei părți:

| Partea                 | Ce este                                                                                         |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| `00000010`             | poziția (offsetul): unde începe acest rând în fișier, numărat în octeți de la 0, în hexazecimal |
| `73 21 0a 52 ...`      | următorii 16 octeți, fiecare ca două cifre hexazecimale                                         |
| `\|s!.Randul doi.se\|` | aceiași 16 octeți ca text, cu `.` pentru octeții care nu sunt litere sau semne                  |

Hexazecimalul este un fel de a scrie numerele cu 16 cifre: `0` până la `9`, apoi `a` până la `f` pentru 10 până la 15. Deci `53` în hexazecimal înseamnă 5 × 16 + 3 = 83, octetul literei `S`. Un rând nou este octetul 10, `0a`, iar un tab este 9, `09`.

**Ca să încerci programul**, apasă Rulează, dă clic în caseta cu rezultatul și lipește textul. Apoi apasă **Termină inputul** sub caseta cu rezultatul (sau Ctrl + D): programul citește fișierul până la capăt, așa că trebuie să știe unde e capătul.

Construiește programul pas cu pas, într-un singur fișier C. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele îi dau programului alte fișiere. Dacă trec toate, ai terminat proiectul.

## Citește fiecare octet

`getchar()` citește un octet și îl dă înapoi ca `int`. Când se termină datele de intrare, dă `EOF`, o valoare care nu e niciun octet. Citește fiecare octet într-un tablou de `unsigned char` (cel mult 65536 de octeți) și numără-i:

```c
while (n < MAXB && (c = getchar()) != EOF) data[n++] = (unsigned char)c;
```

Folosește `unsigned char`: el păstrează un octet ca număr de la 0 la 255. Un `char` obișnuit poate fi negativ pentru octeții peste 127, iar atunci fiecare pas următor iese greșit.

## Octeții în hexazecimal

Afișează octeții câte 16 pe rând. Afișează fiecare octet ca un spațiu și apoi două cifre hexazecimale, cu `%02x`:

```text
 53 61 6c 75 74 2c 20 43 79 62 65 72 53 74 61 72
```

## Unde începe fiecare rând

Înaintea fiecărui rând, afișează poziția lui ca opt cifre hexazecimale (`%08lx` pentru un `long`) și un spațiu. După ultimul rând, afișează la fel mărimea fișierului, pe un rând separat:

```text
00000000  53 61 6c 75 74 2c 20 43 79 62 65 72 53 74 61 72
...
00000071
```

Un fișier gol afișează doar `00000000`.

## Mai ușor de citit

Două schimbări mici fac un rând mai ușor de citit:

- încă un spațiu după al 8-lea octet, ca cei 16 octeți să fie în două grupe de câte 8
- după octeți, două spații și aceiași octeți ca text, între `|` și `|`

```text
00000000  53 61 6c 75 74 2c 20 43  79 62 65 72 53 74 61 72  |Salut, CyberStar|
00000010  73 21 0a 52 61 6e 64 75  6c 20 64 6f 69 09 73 65  |s!.Randul doi.se|
```

În text, un octet sub 32 sau peste 126 se arată ca `.`: acești octeți nu sunt litere sau semne, ca rândul nou `0a` și tabul `09`.

Ultimul rând poate avea mai puțin de 16 octeți. Pune trei spații pentru fiecare octet care lipsește, ca textul lui să înceapă în același loc ca pe celelalte rânduri:

```text
00000070  0a                                                |.|
```

Exact asta afișează adevăratul `hexdump -C`, așa că îți poți verifica programul cu el pe orice calculator care îl are.

## Același rând din nou

Fișierele repetă des aceiași octeți: multe zerouri sau un șir din aceeași literă. Când un rând întreg de 16 octeți e exact la fel ca rândul dinaintea lui, afișează un singur `*` în locul lui și nimic pentru rândurile la fel care vin imediat după. Următorul rând diferit se afișează ca de obicei, cu poziția lui:

```text
00000000  61 61 61 61 61 61 61 61  61 61 61 61 61 61 61 61  |aaaaaaaaaaaaaaaa|
*
00000030  61 61 61 61 61 61 61 61  61 62 0a                 |aaaaaaaaab.|
0000003b
```

`memcmp` compară două bucăți de memorie, octet cu octet. Ultimul rând se afișează mereu când e mai scurt de 16 octeți.

## Ce e în fișier

După dump, afișează un rând gol și un rezumat: mărimea și câți octeți sunt litere, cifre, spații, rânduri noi și orice altceva. Apoi octetul care apare cel mai des, în hexazecimal, cu caracterul între apostrofuri când e o literă sau un semn, și de câte ori apare. Dacă doi octeți apar de același număr de ori, ia-l pe cel mai mic:

```text
Octeti: 113 (litere: 81, cifre: 20, spatii: 4, randuri noi: 4, altele: 4)
Octetul cel mai des: 61 'a', aparitii: 5
```

Un fișier gol nu are un octet cel mai des, așa că nu afișează acel rând. Un tablou de 256 de contoare, câte unul pentru fiecare octet posibil, îi numără pe toți dintr-o singură trecere. Și fișierul stației meteo? Avea un tab acolo unde trebuia să fie un spațiu.
