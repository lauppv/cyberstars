```message
Camille: Tab-ul din browser scrie "CyberStar", fără s! La v1.0 era bine, iar de atunci sunt șapte commit-uri. Poți să afli care l-a stricat și să-l anulezi? E deja pe server, deci pe calea sigură.
```

Știi că ceva mergea la un commit și e stricat la unul mai nou, dar între ele sunt multe
commit-uri. Care l-a stricat? **git bisect** îl găsește pentru tine, cum ai ghici un număr
între 1 și 100: e mai mare decât 50? Mai mic decât 75? Fiecare răspuns taie lista în
două, așa că până și 1.000 de commit-uri iau doar vreo 10 pași. „Bisect” înseamnă a
tăia în două.

Încearcă în locul de joacă. În repo-ul lui de exerciții, titlul și-a pierdut culoarea:
`colours.css` scrie `colr` unde ar trebui să scrie `color`. Era bine la tag-ul `v0.1`,
iar de atunci sunt șapte commit-uri:

```playground
broken-colour
```

Îl pornești și îi spui un commit stricat (bad) și unul bun (good):

```bash
git bisect start
git bisect bad
git bisect good v0.1
```

`git bisect bad` fără id înseamnă „commit-ul pe care sunt acum e stricat”. Apoi Git te
duce la un commit din mijloc și îți așteaptă răspunsul:

```text
Bisecting: 3 revisions left to test after this (roughly 2 steps)
[36b20780cd473ba61a159293ca47d411cb93e037] Add a lesson about lists
```

(„Revisions” e alt cuvânt pentru commit-uri.) Uită-te la problemă acolo, aici cu
`grep color colours.css`, și răspunde `git bisect good` sau `git bisect bad`: când grep
găsește `color: teal;` commit-ul e bun, iar când nu afișează nimic e stricat. Git
sare la următorul mijloc, și tot așa, până spune:

```text
8e50c969097818547d3b628fd1e289bde8e3c6ff is the first bad commit
```

Aici e `Make the heading bold` al Sofiei, iar Git îl arată sub rândul acela, ca
`git show --stat`.

Apoi încheie căutarea, care te duce înapoi de unde ai pornit:

```bash
git bisect reset
```

---

## Misiune: S-ul care lipsește

Folosește bisect ca să găsești commit-ul care a făcut titlul `CyberStar`, încheie bisect-ul și anulează acel commit fără să schimbi istoricul.

**Rezultat așteptat**

Git a numit primul commit rău, ești din nou pe `main`, iar un commit nou îl anulează pe cel rău, așa că titlul scrie din nou `CyberStars`.
