Să găsești e doar jumătate din treabă: apoi copiezi, numeri sau ștergi ce ai găsit.
`find` poate face asta singur, pentru fiecare fișier găsit, dintr-o mișcare.

`-exec` rulează o comandă pentru fiecare fișier. `{}` ține locul căii fișierului, iar
`\;` încheie comanda:

```bash
find photos -name '*.jpg' -exec cp {} ~/backup/ \;
```

Asta copiază fiecare `.jpg` de sub `photos`, la orice adâncime, în `~/backup`. `\`-ul îl
oprește pe shell să mănânce `;`-ul.

Dacă închei cu `+` în loc de `\;`, îi dai multe căi unei singure comenzi deodată, ceea
ce e mai rapid la mii de fișiere:

```bash
find logs -name '*.log' -exec wc -l {} +
```

`-delete` șterge ce a fost găsit. E la fel de definitiv ca `rm`, așa că rulează întâi
același `find` fără el și citește lista.

```bash
find tmp -name '*.tmp'
find tmp -name '*.tmp' -delete
```

---

## Misiune: Toate cheile

Fișierele de chei se termină în `.key`, iar cele ale Halvenor sunt împrăștiate peste tot:
în folderele de deploy, în rapoarte, în backup-uri. Copiază-le pe toate în
`.cache-sync/keys` (folderul e pregătit), cu o singură comandă, oriunde s-ar afla fiecare.

**Rezultat așteptat**

Fiecare fișier `.key` din folderele Halvenor e în `.cache-sync/keys`, copiat de un
singur `find`.
