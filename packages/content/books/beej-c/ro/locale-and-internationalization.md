# 26 Locale și internaționalizare {#26-locale-and-internationalization}

*Localizarea* e procesul prin care îți pregătești aplicația să meargă bine în
diferite locale-uri (sau țări).

Cum poate știi, nu toată lumea folosește același caracter pentru virgula
zecimală sau pentru separatorul de mii… sau pentru monedă.

Locale-urile astea au nume și poți alege unul pe care să-l folosești. De
exemplu, un locale din SUA ar putea scrie un număr așa:

100,000.00

Pe când în Brazilia, același număr s-ar putea scrie cu virgulele și punctele
zecimale inversate:

100.000,00

Asta îți face mai ușor să-ți scrii codul așa încât să-l poți porta cu
ușurință la alte naționalități!

Ei bine, cam așa ceva. Se pare că C are un singur locale încorporat și ăla e
limitat. Specificația lasă aici chiar multă ambiguitate; e greu să fii
complet portabil.

Dar o să facem tot ce putem!

## 26.1 Cum setezi localizarea, rapid și murdar {#261-setting-the-localization-quick-and-dirty}

Pentru apelurile astea, include `<locale.h>`.

Practic există un singur lucru pe care îl poți face portabil aici, când vine
vorba de declararea unui anumit locale. Probabil asta vrei să faci dacă ai de
gând să faci ceva cu locale:

```c
setlocale(LC_ALL, "");  // Use this environment's locale for everything
```

O să vrei să-l apelezi ca programul să fie inițializat cu locale-ul tău
curent.

Dacă intrăm în mai multe detalii, mai e un lucru pe care îl poți face rămânând
portabil:

```c
setlocale(LC_ALL, "C");  // Use the default C locale
```

dar ăsta e apelat implicit de fiecare dată când pornește programul tău, așa
că nu prea e nevoie să-l faci tu.

În al doilea string poți specifica orice locale suportat de sistemul tău.
Asta depinde complet de sistem, deci va varia. Pe sistemul meu pot specifica
asta:

```c
setlocale(LC_ALL, "en_US.UTF-8");  // Non-portable!
```

Și o să meargă. Dar e portabil doar pe sistemele care au exact același nume
pentru exact același locale, iar asta nu poți garanta.

Dându-i un string gol (`""`) ca al doilea argument, îi spui lui C: „Hei, află
tu care e locale-ul curent pe sistemul ăsta, ca să nu trebuiască să ți-l spun
eu.”

## 26.2 Cum obții setările monetare ale locale-ului {#262-getting-the-monetary-locale-settings}

Pentru că mutatul unor bucățele de hârtie verde de colo-colo promite să fie
cheia fericirii[^1], hai să vorbim despre locale-ul monetar. Când scrii cod
portabil, trebuie să știi ce să scrii pentru bani, nu? Fie că e „\$”, „€”,
„¥” sau „£”.

Cum poți scrie codul ăsta fără să înnebunești? Din fericire, odată ce apelezi
`setlocale(LC_ALL, "")`, le poți căuta pur și simplu cu un apel la
`localeconv()`:

```c
struct lconv *x = localeconv();
```

Funcția asta returnează un pointer către un `struct lconv` alocat static, care
are toată informația aia savuroasă pe care o cauți.

Iată câmpurile din `struct lconv` și ce înseamnă.

Mai întâi, câteva convenții. Un `_p_` înseamnă „pozitiv”, `_n_` înseamnă
„negativ”, iar `int_` înseamnă „internațional”. Deși multe dintre ele sunt de
tip `char` sau `char*`, majoritatea (sau string-urile către care arată) sunt de
fapt tratate ca întregi[^2].

Înainte să mergem mai departe, află că `CHAR_MAX` (din `<limits.h>`) e
valoarea maximă care poate fi ținută într-un `char`. Și că multe dintre
valorile `char` de mai jos îl folosesc ca să arate că valoarea nu e
disponibilă în locale-ul dat.

| Câmp | Descriere |
| --- | --- |
| `char *mon_decimal_point` | Caracterul pentru virgula zecimală la bani, de ex. `"."`. |
| `char *mon_thousands_sep` | Caracterul separator de mii la bani, de ex. `","`. |
| `char *mon_grouping` | Descrierea grupării pentru bani (vezi mai jos). |
| `char *positive_sign` | Semnul pozitiv pentru bani, de ex. `"+"` sau `""`. |
| `char *negative_sign` | Semnul negativ pentru bani, de ex. `"-"`. |
| `char *currency_symbol` | Simbolul monedei, de ex. `"$"`. |
| `char frac_digits` | Când afișezi sume de bani, câte cifre să afișezi după virgula zecimală, de ex. `2`. |
| `char p_cs_precedes` | `1` dacă `currency_symbol` vine înaintea valorii la o sumă de bani nenegativă, `0` dacă vine după. |
| `char n_cs_precedes` | `1` dacă `currency_symbol` vine înaintea valorii la o sumă de bani negativă, `0` dacă vine după. |
| `char p_sep_by_space` | Stabilește cum e despărțit `currency symbol` de valoare la sumele nenegative (vezi mai jos). |
| `char n_sep_by_space` | Stabilește cum e despărțit `currency symbol` de valoare la sumele negative (vezi mai jos). |
| `char p_sign_posn` | Stabilește poziția lui `positive_sign` la valorile nenegative. |
| `char n_sign_posn` | Stabilește poziția lui `positive_sign` la valorile negative. |
| `char *int_curr_symbol` | Simbolul internațional al monedei, de ex. `"USD "`. |
| `char int_frac_digits` | Valoarea internațională pentru `frac_digits`. |
| `char int_p_cs_precedes` | Valoarea internațională pentru `p_cs_precedes`. |
| `char int_n_cs_precedes` | Valoarea internațională pentru `n_cs_precedes`. |
| `char int_p_sep_by_space` | Valoarea internațională pentru `p_sep_by_space`. |
| `char int_n_sep_by_space` | Valoarea internațională pentru `n_sep_by_space`. |
| `char int_p_sign_posn` | Valoarea internațională pentru `p_sign_posn`. |
| `char int_n_sign_posn` | Valoarea internațională pentru `n_sign_posn`. |

### 26.2.1 Gruparea cifrelor la bani {#2621-monetary-digit-grouping}

OK, asta e una trăsnită. `mon_grouping` e un `char*`, așa că poate te gândești
că e un string. Dar în cazul ăsta, nu, e de fapt un array de `char`-uri.
Trebuie să se termine întotdeauna fie cu un `0`, fie cu `CHAR_MAX`.

Valorile astea descriu cum se grupează cifrele într-o sumă de bani la
*stânga* virgulei zecimale (partea întreagă).

De exemplu, am putea avea:

```text
  2   1   0
 --- --- ---
$100,000,000.00
```

Astea sunt grupuri de câte trei. Grupul 0 (imediat la stânga virgulei
zecimale) are 3 cifre. Grupul 1 (următorul grup spre stânga) are 3 cifre, iar
ultimul are și el 3.

Deci am putea descrie grupurile astea, de la dreapta (virgula zecimală) spre
stânga, cu o serie de valori întregi care reprezintă mărimile grupurilor:

```text
3 3 3
```

Și asta ar merge pentru valori până la \$100,000,000.

Dar ce-ar fi dacă am avea mai mult? Am putea tot adăuga `3`-uri…

```text
3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3
```

dar asta e o nebunie. Din fericire, putem specifica `0` ca să arătăm că
mărimea grupului de dinainte se repetă:

```text
3 0
```

Ceea ce înseamnă că se repetă din 3 în 3. Asta ar trata \$100, \$1,000,
\$10,000, \$10,000,000, \$100,000,000,000 și așa mai departe.

Poți să o iei razna de-a binelea cu astea, ca să descrii niște grupări
ciudate.

De exemplu:

```text
4 3 2 1 0
```

ar însemna:

```text
$1,0,0,0,0,00,000,0000.00
```

Încă o valoare care poate apărea e `CHAR_MAX`. Ea arată că nu mai trebuie să
aibă loc nicio grupare și poate apărea oriunde în array, inclusiv ca prima
valoare.

```text
3 2 CHAR_MAX
```

ar însemna:

```text
100000000,00,000.00
```

de exemplu.

Iar dacă ai pur și simplu `CHAR_MAX` pe prima poziție din array, asta ți-ar
spune că nu trebuie să fie nicio grupare.

### 26.2.2 Separatori și poziția semnului {#2622-separators-and-sign-position}

Toate variantele `sep_by_space` se ocupă de spațiile din jurul simbolului
monedei. Valorile valide sunt:

| Valoare | Descriere |
| :---: | --- |
| `0` | Niciun spațiu între simbolul monedei și valoare. |
| `1` | Desparte simbolul monedei (și semnul, dacă există) de valoare cu un spațiu. |
| `2` | Desparte simbolul semnului de simbolul monedei (dacă sunt alăturate) cu un spațiu, altfel desparte simbolul semnului de valoare cu un spațiu. |

Variantele `sign_posn` sunt stabilite de valorile următoare:

| Valoare | Descriere |
| :---: | --- |
| `0` | Pune paranteze în jurul valorii și al simbolului monedei. |
| `1` | Pune string-ul semnului în fața simbolului monedei și a valorii. |
| `2` | Pune string-ul semnului după simbolul monedei și valoare. |
| `3` | Pune string-ul semnului direct în fața simbolului monedei. |
| `4` | Pune string-ul semnului direct după simbolul monedei. |

### 26.2.3 Valori de exemplu {#2623-example-values}

Când iau valorile pe sistemul meu, asta văd (string-ul de grupare e afișat ca
valori individuale de byte):

```c
mon_decimal_point  = "."
mon_thousands_sep  = ","
mon_grouping       = 3 3 0
positive_sign      = ""
negative_sign      = "-"
currency_symbol    = "$"
frac_digits        = 2
p_cs_precedes      = 1
n_cs_precedes      = 1
p_sep_by_space     = 0
n_sep_by_space     = 0
p_sign_posn        = 1
n_sign_posn        = 1
int_curr_symbol    = "USD "
int_frac_digits    = 2
int_p_cs_precedes  = 1
int_n_cs_precedes  = 1
int_p_sep_by_space = 1
int_n_sep_by_space = 1
int_p_sign_posn    = 1
int_n_sign_posn    = 1
```

## 26.3 Detalii de localizare {#263-localization-specifics}

Observă cum i-am dat mai devreme lui `setlocale()` macro-ul `LC_ALL`… asta
sugerează că ar putea exista o variantă care te lasă să fii mai precis în
privința *părților* din locale pe care le setezi.

Hai să aruncăm o privire la valorile pe care le poți folosi pentru ele:

| Macro | Descriere |
| --- | --- |
| `LC_ALL` | Setează toate cele de mai jos la locale-ul dat. |
| `LC_COLLATE` | Controlează comportamentul funcțiilor `strcoll()` și `strxfrm()`. |
| `LC_CTYPE` | Controlează comportamentul funcțiilor de lucru cu caractere[^3]. |
| `LC_MONETARY` | Controlează valorile returnate de `localeconv()`. |
| `LC_NUMERIC` | Controlează virgula zecimală pentru familia de funcții `printf()`. |
| `LC_TIME` | Controlează formatarea timpului pentru funcțiile de afișare a orei și datei `strftime()` și `wcsftime()`. |

E destul de des întâlnit să vezi că se setează `LC_ALL`, dar, hei, măcar ai
de unde alege.

Și ar trebui să subliniez că `LC_CTYPE` e unul dintre cei importanți, pentru
că e legat de caracterele wide, o adevărată cutie a Pandorei despre care o să
vorbim mai târziu.

[^1]: „Planeta asta are – sau, mai bine zis, avea – o problemă, și anume
    aceasta: majoritatea oamenilor care trăiau pe ea erau nefericiți aproape
    tot timpul. S-au propus multe soluții pentru această problemă, dar cele
    mai multe dintre ele se ocupau în mare parte de mișcarea unor mici
    bucăți de hârtie verde, ceea ce era ciudat, pentru că, în general, nu
    micile bucăți de hârtie verde erau nefericite.” – The Hitchhiker’s
    Guide to the Galaxy, Douglas Adams

[^2]: Ține minte că `char` e doar un întreg de mărimea unui
    byte.

[^3]: Cu excepția lui `isdigit()` și `isxdigit()`.
