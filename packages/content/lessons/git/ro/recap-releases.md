```message
Maya: Lumea a găsit o greșeală de scriere în 2.1: README-ul zice "Lern to code". E și pe main.
Lukas: Atunci e 2.1.1. Repar-o pe branch-ul de release, pune VERSION la 2.1.1, pune-i tag, dă push la tot. Fă merge la release în main ca fix-ul să ajungă și acolo, și fă-mi fișierul de descărcat.
```

O versiune de reparații (patch release), o versiune mică doar cu reparații, merge de la
început până la descărcare așa:

- reparațiile merg pe branch-ul de versiune, nu pe `main`;
- versiunea crește în ultima ei parte, `2.1.0` → `2.1.1`;
- un tag adnotat o marchează, trimis cu push după nume;
- branch-ul de versiune e unit în `main`, ca să nu se piardă nicio reparație;
- `git archive` împachetează tag-ul pentru descărcare.

---

## Misiune: Versiunea 2.1.1

1. Pe `release-2.1`, repară `Lern` în `Learn` în `README.md`, cu commit-ul
   `Fix a typo in the README`.
2. Pune `VERSION` la `2.1.1`, cu commit-ul `Set the version to 2.1.1`.
3. Pune pe commit-ul ăsta tag-ul `v2.1.1`, adnotat, cu mesajul `Release 2.1.1`.
4. Dă push la `release-2.1` și la tag.
5. Fă merge la `release-2.1` în `main` și dă push la `main`.
6. Fă `~/cyberstars-2.1.1.tar.gz` din `v2.1.1`, într-un folder `cyberstars-2.1.1`.

**Rezultat așteptat**

Pe server, `release-2.1` se termină cu cele două commit-uri ale tale, cu tag-ul adnotat
`v2.1.1` pe al doilea; `main` le are și pe ele, și footer-ul Camillei. Arhiva există.
