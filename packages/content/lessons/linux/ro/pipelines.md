Un pipe poate uni oricâte comenzi îți trebuie. Fiecare ia ce a afișat cea dinainte, îl
schimbă și îl dă mai departe:

Încearcă în folderul de exercițiu de mai jos:

```playground
pipeline
```

```bash
grep error server.log | sort | head -n 3
```

```text
2026-11-01 07:30 error login timeout
2026-11-02 11:15 error page not found
2026-11-02 18:40 error mail server down
```

Citește de la stânga la dreapta: liniile cu erori, puse în ordine, primele trei dintre ele.
Construiește-l pas cu pas în folderul de exercițiu: `grep error server.log` singur afișează
patru linii cu erori în ordinea din log, iar `grep error server.log | sort` le pune în
ordinea datelor.

**sort** pune liniile în ordine, implicit alfabetic. Liniile care încep cu o dată scrisă
`2026-11-03 14:05` ajung în ordinea timpului, pentru că partea cea mai mare a datei vine
prima. Partea următoare arată mai mult din `sort`.

Capătul unui pipeline poate merge într-un fișier cu `>`, ca la orice comandă:

```playground
save
```

```bash
grep error server.log | sort | head -n 3 > first-errors.txt
```

Ecranul rămâne gol; `cat first-errors.txt` arată aceleași trei linii.

Construiește un pipeline pas cu pas: rulează prima comandă, uită-te, adaugă `|` și
următoarea, uită-te din nou. Când ecranul arată ce vrei, adaugă `>`.

---

## Misiune: Ultimele trei

Registrul Halvenor e scris de două servere și unit, așa că nu e în ordinea timpului.
Fondul familiei lui Owen Pryce este `HX-9035`. Salvează **ultimele trei** mutări în el,
după timp, în `~/.cache-sync/proof/pryce-last.txt`, făcut de o singură linie direct din
registru.

**Rezultat așteptat**

`.cache-sync/proof/pryce-last.txt` conține cele mai recente trei transferuri în `HX-9035`,
în ordinea timpului.
