Să găsești e doar jumătate din treabă: apoi copiezi, numeri sau ștergi ce ai găsit.
`find` poate face asta singur, pentru fiecare fișier găsit, dintr-o mișcare.

`-exec` rulează o comandă pentru fiecare fișier. `{}` ține locul căii fișierului, iar
`\;` încheie comanda:

Încearcă în terminalul de exercițiu de mai jos, care stă în folderul tău acasă:

```playground
copy
```

```bash
find photos -name '*.jpg' -exec cp {} ~/backup/ \;
```

`find` n-a afișat nimic: a rulat `cp` în schimb. `ls backup` arată `beach.jpg` și
`snow.jpg`, care era trei foldere mai jos.

Asta copiază fiecare `.jpg` de sub `photos`, la orice adâncime, în `~/backup`. `\`-ul îl
oprește pe shell să mănânce `;`-ul.

Dacă închei cu `+` în loc de `\;`, îi dai multe căi unei singure comenzi deodată, ceea
ce e mai rapid la mii de fișiere:

```playground
count
```

```bash
find logs -name '*.log' -exec wc -l {} +
```

```text
 2 logs/web/access.log
 3 logs/app.log
 5 total
```

Un singur `wc` a primit ambele loguri, așa că a adăugat o linie `total`.

`-delete` șterge ce a fost găsit. E la fel de definitiv ca `rm`, așa că rulează întâi
același `find` fără el și citește lista.

```playground
delete
```

```bash
find tmp -name '*.tmp'
find tmp -name '*.tmp' -delete
```

Prima linie listează `tmp/cache/b.tmp` și `tmp/a.tmp`; a doua le șterge fără un cuvânt.
`find tmp` arată apoi ce a rămas: `tmp`, `tmp/keep.txt` și `tmp/cache`.

---

## Misiune: Toate cheile

Fișierele de chei se termină în `.key`, iar cele ale Halvenor sunt împrăștiate peste tot:
în folderele de deploy, în rapoarte, în backup-uri. Copiază-le pe toate în
`.cache-sync/keys` (folderul e pregătit), cu o singură comandă, oriunde s-ar afla fiecare.

**Rezultat așteptat**

Fiecare fișier `.key` din folderele Halvenor e în `.cache-sync/keys`, copiat de un
singur `find`.
