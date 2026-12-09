Doi prieteni fac un joc pixel art pentru un telefon cu foarte puțină memorie. Nivelurile lor sunt hărți desenate din caractere, iar cea mai mare parte dintr-o hartă e același caracter din nou și din nou: ziduri, podea, apă. În loc să păstreze `####################`, vor să păstreze `20#`. Asta se numește codare pe secvențe (run-length encoding). Tu vei scrie în C unealta care le împachetează nivelurile așa, le despachetează la loc și arată că nu se pierde nimic.

**Datele de intrare** încep cu un cuvânt, `comprima` sau `decomprima`. Fiecare rând de după el este un rând al nivelului:

```text
comprima
####################
#..................#
#..@.......$$$.....#
#..........#####...#
#~~~~~~~~~~~~~~~~~~#
####################
```

**Rezultatul** pentru aceste date, când programul e gata:

```text
20#
#18.#
#2.@7.3$5.#
#10.5#3.#
#18~#
20#

Caractere: 120 -> 36 (economisit: 70%)
Verificare: OK
```

Iar cu `decomprima`, programul face invers. Aceste date de intrare:

```text
decomprima
20#
#18.#
#2.@7.3$5.#
```

dau acest rezultat:

```text
####################
#..................#
#..@.......$$$.....#

Caractere: 19 -> 60
```

Câteva cuvinte pe care le vei întâlni:

| Cuvântul     | Ce înseamnă                                                                            |
| ------------ | -------------------------------------------------------------------------------------- |
| secvență     | același caracter de mai multe ori la rând, ca `$$$`                                    |
| număr        | numărul dinaintea unui caracter, care spune de câte ori se repetă: `3$` înseamnă `$$$` |
| a comprima   | a face nivelul mai scurt, scriind fiecare secvență ca un număr și un caracter          |
| a decomprima | a transforma forma scurtă înapoi în nivel                                              |

**Ca să încerci programul**, apasă Rulează, dă clic în caseta cu rezultatul și lipește datele de intrare. Apoi apasă **Termină inputul** sub caseta cu rezultatul (sau Ctrl + D): programul citește rânduri până se termină datele de intrare.

Construiește programul pas cu pas, într-un singur fișier C. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele împachetează și despachetează alte niveluri. Dacă trec toate, ai terminat proiectul.

## Ce faci cu rândurile

Primul rând spune ce e de făcut: `comprima` sau `decomprima`. Fiecare rând de după el, până se termină datele de intrare, este un rând al nivelului. Citește-le pe toate cu `fgets` (cel mult 100 de rânduri de până la 500 de caractere fiecare) și scoate rândul nou de la finalul fiecăruia.

Dacă primul rând e altceva, afișează `Primul rand trebuie sa fie comprima sau decomprima`.

## Secvențe

Ca să comprimi un rând, scrie fiecare secvență ca lungimea ei și apoi caracterul. Un caracter care apare o singură dată rămâne cum e, fără număr:

```text
#..@.......$$$.....#
```

devine

```text
#2.@7.3$5.#
```

Afișează fiecare rând comprimat, în ordine.

Scrie asta ca o funcție care umple un șir de ieșire. `sprintf` scrie un număr și un caracter într-un buffer mic, iar apoi `strcat` adaugă bufferul la șirul de ieșire.

## Secvențe lungi

O secvență poate fi mai lungă de 9: `20#` are un număr cu două cifre. Funcția ta face asta corect dacă numără toată secvența înainte să scrie ceva. Verifică că un rând cu 120 de caractere la fel devine `120` și caracterul.

## Cât s-a economisit

După rândurile comprimate, afișează un rând gol și mărimile: caracterele tuturor rândurilor adunate, înainte și după, și partea economisită în procente, rotunjită în jos:

```text
Caractere: 120 -> 36 (economisit: 70%)
```

Un nivel gol nu are ce economisi: afișează doar `Caractere: 0 -> 0`.

## Decomprimarea

Când primul rând este `decomprima`, rândurile sunt comprimate. Transformă-l pe fiecare înapoi în nivel: un număr spune de câte ori se repetă caracterul de după el. Afișează nivelul, apoi un rând gol și mărimile, fără procent:

```text
Caractere: 19 -> 60
```

Citești un număr ca pe orice număr: cifră cu cifră, `numar = numar * 10 + (c - '0')`.

## Date stricate

Un fișier comprimat poate ajunge stricat. Înainte să afișezi ceva, verifică fiecare rând și oprește-te la prima problemă:

| Eroarea                              | Când                                                              |
| ------------------------------------ | ----------------------------------------------------------------- |
| `Randul 3: un numar fara caracter`   | un număr chiar la finalul unui rând, fără niciun caracter după el |
| `Randul 2: un numar mai mic decat 2` | un număr 0 sau 1, pe care comprimarea nu-l scrie niciodată        |

Și când comprimi: un nivel cu o cifră în el nu poate fi comprimat așa, pentru că cifra ar arăta ca un număr. Afișează `Randul 4: cifrele nu pot fi comprimate` înainte să afișezi orice altceva.

## Dovedește

Un compresor care pierde date e mai rău decât niciun compresor. După comprimare, decomprimă din nou fiecare rând comprimat, în memorie, și compară-l cu rândul din care a venit (`strcmp`). Afișează rezultatul ca ultim rând:

```text
Verificare: OK
```

Dacă vreun rând s-a întors altfel, afișează `Verificare: ESUAT`. Când programul tău merge, spune mereu OK. Rândul acesta e acolo ca să-i anunțe pe prieteni în ziua în care se strică ceva.
