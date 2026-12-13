```message
Camille: Tab-ul din browser zice "CyberStar", fără s! La v1.0 era bine, și de atunci au fost șapte commit-uri. Poți găsi care l-a stricat?
```

Știi că ceva mergea la un commit și e stricat la unul mai nou, dar între ele sunt multe
commit-uri. Care l-a stricat? **git bisect** îl găsește pentru tine, cum ai ghici un număr
între 1 și 100: e mai mare decât 50? Mai mic decât 75? Fiecare răspuns taie lista în
două, așa că până și 1.000 de commit-uri iau doar vreo 10 pași. „Bisect” înseamnă a
tăia în două.

Îl pornești și îi spui un commit stricat (bad) și unul bun (good):

```bash
git bisect start
git bisect bad
git bisect good v1.0
```

`git bisect bad` fără id înseamnă „commit-ul pe care sunt acum e stricat”. Apoi Git te
duce la un commit din mijloc și îți așteaptă răspunsul:

```text
Bisecting: 3 revisions left to test after this (roughly 2 steps)
[32bb3b7...] Say that it is free
```

(„Revisions” e alt cuvânt pentru commit-uri.) Uită-te la problemă acolo, aici cu
`grep '<title>' index.html`, și răspunde `git bisect good` sau `git bisect bad`. Git
sare la următorul mijloc, și tot așa, până spune:

```text
0624d814e190f99d7edf9a76e60e41feb11fb0a7 is the first bad commit
```

Apoi încheie căutarea, care te duce înapoi de unde ai pornit:

```bash
git bisect reset
```

---

## Misiune: S-ul lipsă

Folosește bisect ca să găsești commit-ul care a schimbat titlul în `CyberStar`, apoi
încheie bisect-ul.

**Rezultat așteptat**

Git îți spune care e primul commit stricat, iar tu ești din nou pe `main`.
