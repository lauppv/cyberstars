Domnul Radu are un magazin de feronerie, iar calculatorul de la casa lui face o singură operație odată. Ca să socotească trei cutii de șuruburi cu reducere, plus livrarea, scrie rezultatele intermediare pe o bucată de hârtie. Vrea să tasteze tot calculul deodată, cu paranteze, ca `(3 * 45 - 20) * 2 + 15`, și să primească răspunsul. Tu vei scrie acest calculator în C, așa cum funcționează calculatoarele adevărate pe dinăuntru: cu două stive, una pentru numere și una pentru operatori.

**Cum funcționează.** Fiecare rând este un calcul, iar programul răspunde imediat. Iată o sesiune așa cum o vezi în caseta cu rezultatul când rulezi un program terminat. După fiecare rând pe care îl tastezi vine răspunsul programului:

```text
2 + 3 * 4
= 14
(2 + 3) * 4
= 20
100 / 7
= 14
100 % 7
= 2
ans * 2
= 4
8 - 3 - 2
= 3
2 * -3
= -6
-(4 + 1) * 2
= -10
p = 12 * 3
p = 36
q = p / 4 + 1
q = 10
p - q
= 26
z + 1
Eroare: nume necunoscut
7 / (3 - 3)
Eroare: impartire la zero
(1 + 2
Eroare: paranteze nepereche
1 + 2)
Eroare: paranteze nepereche
4 +
Eroare: lipseste un numar
3 4
Eroare: lipseste un operator
12 $ 3
Eroare: caracter neasteptat
iesire
La revedere
```

Câteva cuvinte pe care le vei întâlni:

| Cuvântul  | Ce înseamnă                                                                                                                      |
| --------- | -------------------------------------------------------------------------------------------------------------------------------- |
| operator  | un semn care face ceva cu numerele: `+ - * / %`                                                                                  |
| stivă     | o grămadă: pui lucruri deasupra și le iei de deasupra, întâi pe ultimul. În C, un tablou și un contor cu câte lucruri sunt în el |
| `ans`     | ultimul răspuns dat de calculator (de la „answer”, „răspuns” în engleză, ca tasta Ans a calculatoarelor)                         |
| variabilă | o literă mică ce păstrează un rezultat, ca `p`                                                                                   |

**Ca să încerci programul**, apasă Rulează și tastează calculele în caseta cu rezultatul, câte unul pe rând. `iesire` oprește programul.

Construiește programul pas cu pas, într-un singur fișier C. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele tastează alte calcule. Dacă trec toate, ai terminat proiectul.

## Numerele și răspunsul

Citește rânduri întregi cu `fgets`, până se termină datele de intrare sau până la un rând `iesire`. Atunci afișează `La revedere`. Sari peste rândurile goale.

Începe cu cele mai ușoare calcule: numere întregi, `+` și `-`, și spații oriunde. Treci prin rând caracter cu caracter:

- cifrele una după alta formează un număr. Construiește-l cifră cu cifră: `v = v * 10 + (c - '0')`
- un `+` sau un `-` este un operator

Calculează-le de la stânga la dreapta și afișează rezultatul după `= `:

```text
8 - 3 - 2
= 3
```

Numerele sunt întregi și pot fi mari: păstrează-le în `long long` și afișează-le cu `%lld`.

## Două stive

`2 + 3 * 4` face 14, nu 20, pentru că `*` vine primul. Ca să iasă corect, păstrează două stive: un tablou de numere și un tablou de operatori, fiecare cu contorul lui. În timp ce citești rândul:

- un număr se pune deasupra stivei de numere
- un operator calculează întâi fiecare operator din vârful stivei lui care vine **înaintea lui sau odată cu el**, apoi se pune el însuși pe stivă. `*`, `/` și `%` vin înaintea lui `+` și `-`, iar operatorii de același fel merg de la stânga la dreapta

Ca să calculezi un operator, ia-l de pe stiva lui, ia două numere de pe stiva de numere și pune rezultatul înapoi pe ea. La finalul rândului, calculează toți operatorii rămași. Singurul număr rămas pe stivă este răspunsul.

```text
2 + 3 * 4
= 14
100 / 7
= 14
100 % 7
= 2
```

`/` împarte numere întregi și aruncă restul, cum face C. `%` dă restul.

## Paranteze

O `(` se pune pe stiva de operatori așa cum e. O `)` calculează operatorii până ajunge la `(`, apoi aruncă `(`. Și niciun operator nu se calculează trecând de o `(` de pe stivă:

```text
(2 + 3) * 4
= 20
```

## Numere negative

Un `-` acolo unde ar trebui să vină un număr nu e o scădere: face negativ ce vine după el. Asta înseamnă un `-` la început, după un operator sau după o `(`. Dă-i un semn al lui pe stiva de operatori, ca `u`. El vine înaintea tuturor celorlalți operatori și ia un singur număr:

```text
2 * -3
= -6
-(4 + 1) * 2
= -10
```

## Greșeli

Când un rând nu e un calcul corect, afișează o eroare în locul rezultatului și treci la rândul următor:

| Eroarea                        | Când                                                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `Eroare: lipseste un numar`    | un operator sau o `)` acolo unde ar trebui să vină un număr, sau un rând care se termină cu un operator |
| `Eroare: lipseste un operator` | un număr, un nume sau o `(` imediat după un număr                                                       |
| `Eroare: paranteze nepereche`  | o `)` fără o `(` înaintea ei, sau o `(` care nu se închide niciodată                                    |
| `Eroare: caracter neasteptat`  | un caracter care nu e cifră, literă, spațiu, operator sau paranteză                                     |
| `Eroare: impartire la zero`    | împărțire la 0, cu `/` sau cu `%`                                                                       |

O variabilă care spune dacă urmează un număr sau un operator, schimbată pe parcurs, le găsește pe primele două.

## Ține minte

Domnul Radu își folosește din nou rezultatele:

- `ans` într-un calcul înseamnă ultimul răspuns (0 la început). Un rând cu eroare nu îl schimbă
- un rând ca `p = 12 * 3` păstrează rezultatul într-o variabilă, o literă mică, și afișează `p = 36`. El devine și noul `ans`
- o variabilă folosită mai târziu înseamnă valoarea ei: `q = p / 4 + 1` dă `q = 10`

Pentru un nume care nu e `ans` sau o variabilă păstrată, afișează `Eroare: nume necunoscut`. Domnul Radu și-a aruncat bucățile de hârtie.
