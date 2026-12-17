Multe comenzi citesc ce scrii tu când nu primesc un nume de fișier: `wc` așteaptă să
scrii linii, iar Ctrl+D îi spune că ai terminat. Locul din care citește o comandă este
**intrarea** ei (input). `<` o umple dintr-un fișier:

Încearcă în folderul de exercițiu de mai jos:

```playground
input
```

```bash
wc -l < notes.txt
```

```text
42
```

Doar numărul. Rulează `wc -l notes.txt` în același loc și compară.

Compar-o cu `wc -l notes.txt`, care afișează `42 notes.txt`. Prin `<`, `wc` primește doar
liniile, niciodată numele fișierului, așa că numărul vine singur. Asta contează când
răspunsul merge într-un alt fișier sau într-o propoziție.

`<` și `>` merg pe aceeași linie: intrarea vine dintr-un fișier, rezultatul merge în altul.

```playground
both
```

```bash
wc -l < notes.txt > count.txt
```

Nimic pe ecran: numărul a ajuns în `count.txt`. `cat count.txt` afișează `42`.

---

## Misiune: Numărul singur

Raportul pe care îl construiești are nevoie de un număr: câte mutări HX conține
`hx-moves.txt`. Salvează-l în `~/.cache-sync/proof/hx-count.txt`, numărul singur, fără
numele fișierului lângă el, făcut de `wc` care citește fișierul ca intrare.

**Rezultat așteptat**

`.cache-sync/proof/hx-count.txt` conține numărul de linii din `hx-moves.txt` și nimic
altceva.
