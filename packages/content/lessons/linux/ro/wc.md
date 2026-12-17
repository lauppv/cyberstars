Câte comenzi au venit azi, câte erori s-au scris în log, cât de lung e fișierul ăsta:
când o linie conține un singur lucru, numărul de linii răspunde la întrebare. **wc**
(word count) face numărătoarea.

Fără opțiuni afișează trei numere, apoi numele fișierului: linii, cuvinte, bytes.

Încearcă în folderul de exercițiu de mai jos:

```playground
count
```

```bash
wc guests.txt
```

```text
 4  9 48 guests.txt
```

Patru linii, nouă cuvinte, 48 de bytes. Scrie `cat guests.txt` ca să verifici: patru
nume, câte unul pe linie.

O opțiune păstrează un singur număr:

| Opțiune | Numără                                                   |
| ------- | -------------------------------------------------------- |
| `-l`    | linii                                                    |
| `-w`    | cuvinte (orice între spații)                             |
| `-c`    | bytes                                                    |
| `-m`    | caractere (o literă ca `ș` e un caracter, dar doi bytes) |

```playground
lines
```

```bash
wc -l guests.txt
```

```text
4 guests.txt
```

Dă-i mai multe fișiere și numără fiecare fișier, apoi adaugă o linie `total`. Încearcă
`wc -l guests.txt helpers.txt` aici:

```text
 4 guests.txt
 2 helpers.txt
 6 total
```

---

## Misiune: Lista pe care nu o păstrează

Notița pe care ai citit-o în acest folder spune că Halvenor ține conturile liniștite
(quiet accounts) în afara exportului de clienți. Și totuși, chiar aici e o listă cu
ele, câte un client pe linie.

Câți clienți sunt pe ea? Arată numărul de linii și nimic altceva despre fișier.

**Rezultat așteptat**

Pe ecran e o singură linie: numărul de linii din listă, apoi numele ei.
