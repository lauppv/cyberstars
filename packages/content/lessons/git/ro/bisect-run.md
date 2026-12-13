```message
Camille: Pagina și-a pierdut fontul: totul apare în Times New Roman. La v1.0 era bine, și de atunci au fost unsprezece commit-uri.
Lukas: Nu le verifica de mână. Ți-am lăsat check.sh în folderul home: iese cu 0 când style.css are fontul și cu 1 când nu. Lasă bisect să-l ruleze.
```

La `git bisect`, ai verificat singur fiecare commit și ai răspuns good sau bad. Când un
script poate spune asta, **git bisect run** răspunde în locul tău. Rulează scriptul pe
fiecare commit și îi citește codul de ieșire, numărul pe care îl dă înapoi un program
când se termină: 0 înseamnă bun, 1 înseamnă stricat.

```bash
git bisect start HEAD v1.0
git bisect run bash ~/check.sh
```

`git bisect start` primește deodată commit-ul stricat și unul bun. Apoi `run` merge
singur până afișează primul commit stricat:

```text
ab6de439308bb204975203231e423d0b9dd33a1b is the first bad commit
```

Încheie cu `git bisect reset`, ca înainte.

Un lucru de urmărit: scriptul trebuie să stea **în afara** repository-ului, sau să fie în
fiecare commit. Bisect te duce la commit-uri vechi, iar un script adăugat abia de curând
ar dispărea la jumătatea drumului. De aceea Lukas l-a pus în folderul tău personal.

---

## Misiune: Lasă scriptul să-l găsească

Folosește bisect cu `~/check.sh` de la Lukas ca să găsești commit-ul care a pierdut
fontul, apoi încheie bisect-ul.

**Rezultat așteptat**

Git îți spune care e primul commit stricat, iar tu ești din nou pe `main`.
