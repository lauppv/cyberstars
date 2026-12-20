# Numărarea în binar {#counting-in-binary}

Un calculator ține fiecare număr ca pe un șir de întrerupătoare. Fiecare întrerupător e pornit sau oprit, deci ține una din două cifre: 1 sau 0. Un șir de astfel de cifre este un număr în **binar**, sau în baza 2.

## Zece degete, două cifre {#ten-fingers-two-digits}

Numărăm în baza 10 pentru că avem zece degete. Când o cifră trece de 9, revine la 0, iar cifra din stânga ei crește cu unu. Binarul face la fel, doar mai devreme: după 1 vine 10.

| Baza 10 | Baza 2 | Întrerupătoare pornite |
| ------: | -----: | :--------------------- |
|       0 |      0 | niciunul               |
|       1 |      1 | primul                 |
|       2 |     10 | al doilea              |
|       3 |     11 | primul<br>și al doilea |
|       4 |    100 | al treilea             |

> [!NOTE]
> Un întrerupător se numește **bit**, prescurtarea de la *binary digit* (cifră binară). Opt biți fac un **byte**.

## Cât valorează un șir de biți {#what-a-row-of-bits-is-worth}

Fiecare loc valorează de două ori cât locul din dreapta lui. Cu $n$ biți, locul din extrema stângă valorează $2^{n-1}$, iar tot șirul poate ține $2^n$ numere, de la $0$ la $2^n - 1$:

$$
b_{n-1} \cdot 2^{n-1} + \dots + b_1 \cdot 2 + b_0 = \sum_{i=0}^{n-1} b_i \cdot 2^i
$$

Deci un byte ține numerele de la 0 la 255[^byte].

> [!TIP] Încearcă
> Scrie-ți vârsta în binar. Pornește de la cea mai mare putere a lui 2 care încape, apoi completează locurile din dreapta ei.

Mai departe, calculatorul trebuie să adune aceste numere: vezi [Adunarea a două numere](adding-two-numbers.md#one-bit-at-a-time).

- [x] Numără de la 0 la 4 în binar
- [ ] Numără până la 15 cu patru biți

[^byte]: $2^8 = 256$ de numere, iar primul este 0.
