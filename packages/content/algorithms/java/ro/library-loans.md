Creează o clasă **Biblioteca** care ține evidența cărților și a exemplarelor lor. Fiecare carte are un ID. Clasa trebuie să aibă:

- `adaugaCarte(String id)`: adaugă un exemplar al cărții
- `imprumuta(String id)`: împrumută un exemplar liber al cărții
- `returneazaCarte(String id)`: primește înapoi un exemplar al cărții

Citește comenzile de la stdin și afișează rezultatul fiecărei comenzi `imprumuta`, `returneaza` și `stare`.

### Date de intrare

- Linia 1: un număr întreg N, numărul de comenzi (1 <= N <= 2·10^4)
- Următoarele N linii: câte o comandă pe linie, un cuvânt și un ID de carte separate printr-un spațiu
- Un ID de carte are între 1 și 20 de caractere, doar litere englezești și cifre

Comenzi:

- `adauga ID`: adaugă un exemplar al cărții. Nu afișa nimic.
- `imprumuta ID`: dacă un exemplar este liber, împrumută-l și afișează `Imprumutat ID`. Dacă există cartea, dar niciun exemplar nu este liber, afișează `Indisponibil`. Dacă cartea nu a fost adăugată niciodată, afișează `Carte inexistenta`.
- `returneaza ID`: dacă un exemplar al cărții este împrumutat, primește-l înapoi și afișează `Returnat ID`. Altfel afișează `Neimprumutat` (și pentru o carte care nu a fost adăugată niciodată).
- `stare ID`: afișează `ID: X din Y disponibile`, unde X este numărul de exemplare libere, iar Y numărul tuturor exemplarelor. Dacă cartea nu a fost adăugată niciodată, afișează `Carte inexistenta`.

### Rezultat

- Câte o linie pentru fiecare comandă `imprumuta`, `returneaza` și `stare`

### Exemple

```
Intrare:
6
adauga Dune
imprumuta Dune
imprumuta Dune
stare Dune
returneaza Dune
stare Dune

Ieșire:
Imprumutat Dune
Indisponibil
Dune: 0 din 1 disponibile
Returnat Dune
Dune: 1 din 1 disponibile
```

```
Intrare:
5
adauga Emma
adauga Emma
imprumuta Emma
imprumuta Hamlet
stare Emma

Ieșire:
Imprumutat Emma
Carte inexistenta
Emma: 1 din 2 disponibile
```

```
Intrare:
3
returneaza Ulysses
adauga Ulysses
returneaza Ulysses

Ieșire:
Neimprumutat
Neimprumutat
```

O carte poate fi returnată doar după ce a fost împrumutată.

```
Intrare:
4
stare Book1
adauga Book1
adauga book1
stare Book1

Ieșire:
Carte inexistenta
Book1: 1 din 1 disponibile
```

ID-urile țin cont de litere mari și mici: `Book1` și `book1` sunt două cărți diferite.
