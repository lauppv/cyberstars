Pavel ține banii clasei lui, iar în primăvara asta clasa merge în excursie. El trebuie să socotească autocarul, biletele la muzeu, prânzul, totalul și cât plătește fiecare copil. Și de fiecare dată când un copil nu poate veni, se schimbă toate numerele. Un tabel de calcul, un program ca Excel, le-ar schimba singur, dar calculatoarele școlii nu au așa ceva. Tu vei scrie unul mic.

Un tabel de calcul este un tabel de celule. O celulă poate avea un număr, un text sau o formulă: un calcul care poate folosi alte celule, ca `B5 / C2`. Tabelul arată mereu cele mai noi rezultate.

**Datele de intrare** sunt comenzi, câte una pe rând:

```text
A1 = "Ce"
B1 = "Cost"
C1 = "Copii"
A2 = "Autocar"
B2 = 900
C2 = 30
A3 = "Muzeu"
B3 = 15 * C2
A4 = "Pranz"
B4 = C2 * (12.5 + 2)
A5 = "Total"
B5 = SUM(B2:B4)
A6 = "Pe copil"
B6 = B5 / C2
afiseaza
arata B6
C2 = 0
arata B6
C2 = 30
D1 = D2 + 1
D2 = D1 * 2
E1 = (2 + 3
E2 = A1 + 1
E3 = MAX(B2:B4) - MIN(B2:B4)
afiseaza
arata Z9
salut
B9 =
```

**Rezultatul** pentru aceste date, când programul e gata:

```text
        A         B         C
  1 Ce        Cost      Copii
  2 Autocar          900        30
  3 Muzeu            450
  4 Pranz            435
  5 Total           1785
  6 Pe copil       59.50
B6 = B5 / C2 -> 59.50
B6 = B5 / C2 -> #DIV/0!
        A         B         C         D         E
  1 Ce        Cost      Copii        #CYCLE!   #ERROR!
  2 Autocar          900        30   #CYCLE!   #VALUE!
  3 Muzeu            450                           465
  4 Pranz            435
  5 Total           1785
  6 Pe copil       59.50
Z9 e goala
Nu inteleg: salut
```

Comenzile:

| Comanda    | Ce face                                                                        |
| ---------- | ------------------------------------------------------------------------------ |
| `B2 = 900` | pune ceva într-o celulă: un număr, un text între ghilimele duble sau o formulă |
| `B2 =`     | golește celula                                                                 |
| `afiseaza` | arată tot tabelul                                                              |
| `arata B6` | arată formula unei celule și rezultatul ei                                     |

Numele unei celule este litera unei coloane și numărul unui rând: `A1`, `B12`.

**Ca să încerci programul**, apasă Rulează și tastează comenzile în caseta cu rezultatul, sau lipește-le pe toate deodată. Programul răspunde imediat la `afiseaza` și `arata`. Când nu mai ai rânduri, apasă **Termină inputul** sub caseta cu rezultatul (sau Ctrl + D), iar programul se oprește.

Construiește programul pas cu pas, într-un singur fișier. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele îi tastează programului alte tabele. Dacă trec toate, ai terminat proiectul.

## Celulele și tabelul

Citește comenzile până se termină datele de intrare: când nu mai sunt rânduri, `input()` se oprește cu o eroare numită `EOFError`.

`B2 = 900` pune ceva într-o celulă și înlocuiește ce era acolo. `B2 =` fără nimic după golește celula. Păstrează textul fiecărei celule într-un dicționar, exact așa cum a fost tastat după `=`. Nu păstra rezultate: calculează-le doar când le arăți.

Deocamdată, celulele au numere și texte. Un text se scrie între ghilimele duble (`A1 = "Ce"`) și se arată fără ele.

`afiseaza` arată tabelul:

```text
        A         B         C
  1 Ce        Cost      Copii
  2 Autocar          900        30
  3 Muzeu            450
```

- primul rând are literele coloanelor, fiecare în mijlocul a 10 caractere, după patru spații
- apoi câte un rând pentru fiecare rând al tabelului, de la 1 până la ultimul rând folosit: numărul rândului aliniat la dreapta pe 3 caractere, un spațiu, apoi fiecare coloană de la `A` până la ultima coloană folosită, pe 10 caractere
- numerele sunt aliniate la dreapta, iar textele la stânga. O celulă goală înseamnă 10 spații
- scoate spațiile de la finalul fiecărui rând
- un număr întreg se arată fără zecimale (`900`), orice alt număr cu două (`59.50`)

Înainte ca vreo celulă să aibă ceva în ea, `afiseaza` arată `(gol)`.

## Calcule

O celulă poate avea o formulă: `B4 = 30 * (12.5 + 2)`. Calculeaz-o ca la matematică: întâi parantezele, apoi `*` și `/`, apoi `+` și `-`, iar de la stânga la dreapta când sunt egale. Un `-` în fața unui număr sau a unei paranteze îl face negativ: `-(2 + 3)` este `-5`.

Calculatoarele fac asta cu trei funcții mici care se apelează una pe alta. O funcție care se apelează pe ea însăși, direct sau printr-o alta, este **recursivă**:

- `expr` citește un `term`, apoi, cât timp urmează un `+` sau un `-`, încă un `term`
- `term` citește un `factor`, apoi, cât timp urmează un `*` sau un `/`, încă un `factor`
- `factor` citește un număr, sau un `-` și apoi un `factor`, sau o `(`, o `expr` și o `)`

Întâi taie formula în bucăți: numere, nume de celule și fiecare dintre `+ - * / ( ) :` separat. Apoi lasă cele trei funcții să treacă prin bucăți. Pentru că `factor` apelează `expr` pentru o paranteză, parantezele din paranteze merg de la sine.

Încearcă: `A1 = -(2 - 10) / 2` și apoi `arata A1` ar trebui să dea `A1 = -(2 - 10) / 2 -> 4`.

## Celule care folosesc celule

O formulă poate numi alte celule: `B6 = B5 / C2`. Ca să calculeze `B6`, programul tău calculează întâi `B5` și `C2`, care pot folosi alte celule, și așa mai departe: din nou recursivitate. O celulă goală contează ca 0.

`arata B6` afișează formula unei celule și rezultatul ei:

```text
B6 = B5 / C2 -> 59.50
```

Pentru o celulă goală, afișează `Z9 e goala`. Schimbă `C2`, apoi `arata B6` din nou: rezultatul nou e acolo, pentru că nu se păstrează nimic și totul se calculează când e nevoie.

## Zone

O zonă este un dreptunghi de celule, de la un colț la celălalt: `B2:B4` înseamnă `B2`, `B3` și `B4`. Trei funcții folosesc zone:

- `SUM(B2:B4)` adună toate celulele zonei
- `MIN(B2:B4)` dă cea mai mică valoare
- `MAX(B2:B4)` dă cea mai mare valoare

Colțurile pot veni în orice ordine (`B4:B2` este aceeași zonă), iar celulele goale contează ca 0:

```text
B5 = SUM(B2:B4)
E3 = MAX(B2:B4) - MIN(B2:B4)
```

## Când ceva nu e în regulă

Uneori o celulă nu poate fi calculată. Atunci arată o eroare în locul unui număr:

| Eroarea   | Când                                                                                |
| --------- | ----------------------------------------------------------------------------------- |
| `#DIV/0!` | formula împarte la 0                                                                |
| `#VALUE!` | formula face calcule cu o celulă care are text                                      |
| `#ERROR!` | formula nu poate fi citită: `(2 + 3`, `2 +`, sau un caracter pe care nu îl cunoaște |

O celulă care folosește o celulă cu eroare arată aceeași eroare.

Fă-ți propria clasă de excepție, aruncă excepția acolo unde ceva nu e în regulă și prinde-o o singură dată, în jurul întregii formule a celulei pe care o arăți. Eroarea urcă apoi singură prin oricâte celule.

## În cerc

`D1 = D2 + 1` și `D2 = D1 * 2` au nevoie una de alta, așa că calculul oricăreia nu s-ar termina niciodată. Acesta este un cerc.

Păstrează un set cu celulele pe care le calculezi chiar acum. Când programul tău are nevoie de o celulă care e deja în set, formulele se învârt în cerc. Atunci fiecare celulă din cerc, și fiecare celulă care folosește una dintre ele, arată `#CYCLE!`:

```text
        A         B         C         D         E
  1 Ce        Cost      Copii        #CYCLE!   #ERROR!
  2 Autocar          900        30   #CYCLE!   #VALUE!
```

Ultimele două reguli:

- un rând care nu e o comandă și nu pune nimic într-o celulă afișează `Nu inteleg: salut`
- un nume dinainte de `=` care nu e o celulă afișează `Nu e celula: total`

Pavel a socotit toată excursia în zece minute.
