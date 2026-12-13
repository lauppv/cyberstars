```message
Camille: Pagina și-a pierdut fontul: totul apare în Times New Roman. La v1.0 era bine, și de atunci au fost unsprezece commit-uri.
Lukas: Nu le verifica de mână. Ți-am lăsat check.sh în folderul home: iese cu 0 când style.css are fontul și cu 1 când nu. Lasă bisect să-l ruleze.
```

În `git bisect` ai verificat tu fiecare commit și ai răspuns good sau bad. Când un
script poate să-ți spună, **git bisect run** răspunde în locul tău: rulează scriptul
pe fiecare commit și ia codul de ieșire 0 ca good și 1 ca bad.

```bash
git bisect start HEAD v1.0
git bisect run bash ~/check.sh
```

`git bisect start` primește deodată commit-ul stricat și unul bun. Apoi `run` merge
singur până afișează primul commit stricat:

```text
ab6de439308bb204975203231e423d0b9dd33a1b is the first bad commit
```

Îl închei cu `git bisect reset`, ca înainte.

Scriptul trebuie să stea **în afara** repository-ului sau să fie în fiecare commit:
bisect trece pe commit-uri vechi, iar un script adăugat abia de curând ar dispărea
la jumătatea drumului. De asta l-a pus Lukas în folderul tău home.

---

## Misiune: Lasă scriptul să-l găsească

Folosește bisect cu `~/check.sh` de la Lukas ca să găsești commit-ul care a pierdut
fontul, apoi încheie bisect-ul.

**Rezultat așteptat**

Git îți spune care e primul commit stricat, iar tu ești din nou pe `main`.
