Primele linii ale unui fișier mare îți spun ce este: numele coloanelor unui tabel,
începutul unui log, titlul unui raport. Rareori îți trebuie mai mult ca să știi dacă e
fișierul pe care îl vrei.

**head** afișează primele 10 linii ale unui fișier:

```bash
head prices.csv
```

`-n` și un număr aleg câte:

```bash
head -n 3 prices.csv
```

```text
product,price,stock
apples,1.20,340
bread,2.50,80
```

`-n 3` se poate scrie și `-3`. Cu mai multe fișiere, `head` afișează câteva linii din
fiecare, sub numele fișierului.

Un fișier **CSV** este un tabel scris ca text: un rând pe linie, coloanele despărțite
prin virgule și, de obicei, numele coloanelor pe prima linie. De aceea `head` e primul
lucru pe care îl încerci pe unul.

---

## Misiune: Ce păstrează

Stai acolo unde Halvenor își ține exporturile. Exportul de clienți are sute de linii:
arată doar numele coloanelor lui și primii cinci clienți.

**Rezultat așteptat**

Pe ecran sunt șase linii: linia cu numele coloanelor, apoi primii cinci clienți.
