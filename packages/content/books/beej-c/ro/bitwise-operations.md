# 24 Operații pe biți {#24-bitwise-operations}

Aceste operații numerice îți permit practic să manipulezi biți individuali
din variabile, ceea ce se potrivește, pentru că C e un limbaj atât de low
level (de nivel scăzut)[^1].

Dacă nu ești familiarizat cu operațiile pe biți, [Wikipedia are un
articol bun despre operațiile pe
biți](https://en.wikipedia.org/wiki/Bitwise_operation)[^2].

## 24.1 AND, OR, XOR și NOT pe biți {#241-bitwise-and-or-xor-and-not}

Pentru fiecare dintre acestea, asupra operanzilor (care în cazul ăsta
trebuie să fie de un tip întreg) au loc [conversiile aritmetice
uzuale](types-iii-conversions.md#1542-the-usual-arithmetic-conversions), iar
apoi se execută operația pe biți potrivită.

| Operație | Operator | Exemplu |
| --- | :---: | --- |
| AND | `&` | `a = b & c` |
| OR | `\|` | `a = b \| c` |
| XOR | `^` | `a = b ^ c` |
| NOT | `~` | `a = ~c` |

Observă cât seamănă cu operatorii booleeni `&&` și `||`.

Au și variante prescurtate cu atribuire, asemănătoare cu `+=` și `-=`:

| Operator | Exemplu | Echivalentul scris pe larg |
| --- | --- | --- |
| `&=` | `a &= c` | `a = a & c` |
| `\|=` | `a \|= c` | `a = a \| c` |
| `^=` | `a ^= c` | `a = a ^ c` |

## 24.2 Deplasarea pe biți {#242-bitwise-shift}

Pentru acestea, asupra fiecărui operand (care trebuie să fie de un tip
întreg) se fac [promovările
întregilor](types-iii-conversions.md#1541-the-integer-promotions), iar apoi
se execută o deplasare (shift) pe biți. Tipul rezultatului e tipul
operandului din stânga, după promovare.

Biții noi sunt completați cu zerouri, cu o posibilă excepție, menționată
mai jos la comportamentul definit de implementare.

| Operație | Operator | Exemplu |
| --- | :---: | --- |
| Deplasare la stânga | `<<` | `a = b << c` |
| Deplasare la dreapta | `>>` | `a = b >> c` |

Există aceeași prescurtare și pentru deplasări:

| Operator | Exemplu | Echivalentul scris pe larg |
| --- | --- | --- |
| `>>=` | `a >>= c` | `a = a >> c` |
| `<<=` | `a <<= c` | `a = a << c` |

Ai grijă la comportamentul nedefinit: fără deplasări negative și fără
deplasări mai mari decât dimensiunea operandului din stânga, după
promovare.

Ai grijă și la comportamentul definit de implementare: dacă deplasezi la
dreapta un număr negativ, rezultatele sunt definite de implementare. (E
perfect în regulă să deplasezi la dreapta un `int` cu semn, doar
asigură-te că e pozitiv.)

[^1]: Nu că alte limbaje n-ar face asta – o fac. E interesant câte limbaje
    moderne folosesc pentru operațiile pe biți aceiași operatori ca C.

[^2]: <https://en.wikipedia.org/wiki/Bitwise_operation>
