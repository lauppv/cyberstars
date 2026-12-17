```message
Maya: Lumea a găsit o greșeală în 2.1: README-ul scrie "Lern to code". E și pe main.
Lukas: Atunci e 2.1.1. Pe branch-ul de lansare: reparația ca "Fix a typo in the README", apoi VERSION la 2.1.1 ca "Set the version to 2.1.1", cu tag-ul v2.1.1 și mesajul "Release 2.1.1". Dă push la tot. Apoi reparația intră și în main, prin merge, iar eu am nevoie de fișierul de descărcat: ~/cyberstars-2.1.1.tar.gz, cu totul într-un folder cyberstars-2.1.1.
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

Lansează 2.1.1 cum a cerut Lukas, de pe branch-ul de lansare pe server, apoi adu-o în `main` și fă fișierul de descărcat.

**Rezultat așteptat**

Pe server, `release-2.1` se termină cu cele două commit-uri ale tale, cu tag-ul adnotat `v2.1.1` pe al doilea; `main` le are, și footer-ul Camillei. Arhiva există.
