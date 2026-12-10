Creează o clasă **Automat**. Automatul vinde produse, iar fiecare produs are un cod, un preț și un număr de bucăți în stoc. Automatul păstrează și banii pe care i-a introdus clientul, numiți credit. Creditul începe de la 0. Clasa trebuie să aibă:

- `introdu(int suma)`: adaugă suma la credit
- `alege(String cod)`: încearcă să vândă o bucată din produs
- `restituie()`: dă înapoi tot creditul

Citește produsele și apoi comenzile de la stdin și afișează rezultatul fiecărei comenzi `alege` și `rest`.

### Date de intrare

- Linia 1: un număr întreg P, numărul de produse (1 <= P <= 20)
- Următoarele P linii: un produs ca `COD PRET STOC`, separate prin spații. COD este o literă mare și o cifră (de exemplu `A1`), iar două produse nu au niciodată același cod (1 <= PRET <= 1000, 0 <= STOC <= 100)
- Linia următoare: un număr întreg N, numărul de comenzi (1 <= N <= 2·10^4)
- Următoarele N linii: câte o comandă pe linie

Comenzi:

- `introdu X`: adaugă X la credit (1 <= X <= 1000). Nu afișa nimic.
- `alege COD`: verifică aceste reguli în această ordine:
  1. Dacă niciun produs nu are acest cod, afișează `Produs necunoscut`.
  2. Dacă produsul nu mai are bucăți, afișează `Epuizat`.
  3. Dacă creditul este mai mic decât prețul, afișează `Mai introdu X`, unde X este prețul minus creditul.
  4. Altfel afișează `Livrat COD`. Prețul se scade din credit, iar stocul scade cu 1.
- `rest`: afișează `Rest X`, unde X este creditul (poate fi 0), și fă creditul 0.

### Rezultat

- Câte o linie pentru fiecare comandă `alege` și `rest`

### Exemple

```
Intrare:
2
A1 150 2
B2 90 0
5
introdu 100
alege A1
introdu 100
alege A1
rest

Ieșire:
Mai introdu 50
Livrat A1
Rest 50
```

```
Intrare:
1
C3 50 1
5
alege D4
introdu 200
alege C3
alege C3
rest

Ieșire:
Produs necunoscut
Livrat C3
Epuizat
Rest 150
```

```
Intrare:
1
B2 90 0
2
alege B2
rest

Ieșire:
Epuizat
Rest 0
```

Un produs fără bucăți rămase este `Epuizat`, chiar dacă creditul este prea mic ca să-l plătească.

```
Intrare:
1
E5 30 5
4
introdu 100
alege E5
alege E5
alege E5

Ieșire:
Livrat E5
Livrat E5
Livrat E5
```

Creditul rămâne în automat după o vânzare, așa că poate plăti bucata următoare: 100, apoi 70, apoi 40, iar la final rămân 10.
