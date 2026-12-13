```message
Camille: Tab-ul din browser zice "CyberStar", fără s! La v1.0 era bine, și de atunci au fost șapte commit-uri. Poți găsi care l-a stricat?
```

Când știi că ceva mergea la un commit și e stricat la unul mai nou, **git bisect**
găsește commit-ul care l-a stricat. La fiecare pas împarte lista în două, așa că
chiar și 1.000 de commit-uri îți iau doar vreo 10 pași.

Îl pornești și îi spui un commit stricat și unul bun:

```bash
git bisect start
git bisect bad
git bisect good v1.0
```

`git bisect bad` fără id înseamnă „commit-ul pe care sunt e stricat”. Apoi Git trece
pe un commit de la mijloc și te întreabă de el:

```text
Bisecting: 3 revisions left to test after this (roughly 2 steps)
[32bb3b7...] Say that it is free
```

Uită-te la problemă acolo, aici cu `grep '<title>' index.html`, și răspunde
`git bisect good` sau `git bisect bad`. Git sare la următorul mijloc, și tot așa,
până când spune:

```text
0624d814e190f99d7edf9a76e60e41feb11fb0a7 is the first bad commit
```

Apoi îl închei, și te întorci unde ai pornit:

```bash
git bisect reset
```

---

## Misiune: S-ul lipsă

Folosește bisect ca să găsești commit-ul care a schimbat titlul în `CyberStar`, apoi
încheie bisect-ul.

**Rezultat așteptat**

Git îți spune care e primul commit stricat, iar tu ești din nou pe `main`.
