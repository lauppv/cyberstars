```message
Maya: Două întrebări pentru ședința echipei. Cine a făcut cele mai multe commit-uri din 12 martie încoace? Și cine a schimbat cel mai des file3, de la început?
```

**git shortlog** grupează istoricul după autor, ca să vezi cine ce commit-uri a făcut.
Cu `-s` (de la „summary”, rezumat) dă doar câte commit-uri a făcut fiecare persoană, iar
cu `-n` (de la „numbered”) îi pune primii pe cei cu cele mai multe:

Încearcă în locul de joacă, pe repo-ul de exerciții:

```playground
moved
```

```bash
git shortlog -sn HEAD
```

```text
     4	Diego Herrera
     2	Camille Laurent
     2	Lukas Weber
     2	Oliver Bennett
     2	Sofia Rossi
```

Oamenii cu același număr vin în ordinea numelor.

De ce `HEAD` la final? Spune de unde să înceapă numărătoarea. Fără el, `git shortlog`
așteaptă să i se trimită rezultatul lui `git log`. Aici nu i se trimite nimic, așa că nu
afișează nimic. Deci dă-i mereu `HEAD` sau numele unui branch.

Fără `-s`, arată mesajele fiecărei persoane sub numele ei: un rezumat rapid când scrii
notele unei versiuni. Celelalte filtre merg și ele: `git shortlog -sn --since=2026-02-10
HEAD` numără doar commit-urile de pe 10 februarie încoace.

O vorbă de grijă: numărul de commit-uri spune puțin despre câtă muncă a făcut cineva.
Commit-urile mici și clare sunt un obicei bun, așa că un om atent poate avea multe.
Citește numerele ca o imagine a istoricului, nu ca un scor.

---

## Misiune: Două clasamente

Arată câte commit-uri a făcut fiecare din 12 martie 2026 încoace, cel mai harnic primul. Apoi arată același clasament pentru commit-urile care au schimbat `file3`.

**Rezultat așteptat**

Două clasamente, câte un rând pe persoană, cu un număr, cel mai mare primul.
