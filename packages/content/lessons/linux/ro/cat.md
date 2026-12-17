Setările, notițele și scripturile de pe o mașină Linux sunt fișiere text simple, adesea
scurte. **cat** este cel mai rapid mod de a citi unul: afișează tot fișierul pe ecran.

Încearcă în folderul de exercițiu de mai jos:

```playground
read
```

```bash
cat shopping.txt
```

```text
bread
milk
apples
```

Cele trei linii ale fișierului, așa cum sunt scrise în el.

Dă-i mai multe fișiere și le afișează unul după altul, ca un singur text. De aici îi
vine numele: le con**cat**enează, le leagă cap la cap.

```playground
join
```

```bash
cat monday.txt tuesday.txt
```

```text
Monday: call the bank
Tuesday: send the report
```

Fișierele apar în ordinea în care le numești. Încearcă `cat tuesday.txt monday.txt`:
acum linia de marți vine prima.

`cat` e făcut pentru fișiere scurte. Un fișier de mii de linii fuge peste marginea de
sus a ecranului înainte să-l poți citi; lecțiile următoare arată uneltele pentru astfel
de fișiere.

---

## Misiune: Două jumătăți

Stai în notițele ascunse ale adminilor. Una dintre notițele lor e împărțită în două
fișiere, o primă și o a doua jumătate.

Citește ambele jumătăți ca un singur text, prima jumătate întâi, cu o singură comandă.

**Rezultat așteptat**

Toată notița e pe ecran, prima jumătate deasupra celei de-a doua, afișată de o singură
comandă.
