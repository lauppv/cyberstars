```message
Camille: Pagina și-a pierdut fontul: totul apare în Times New Roman. La v1.0 era bine, iar de atunci sunt unsprezece commit-uri.
Lukas: Nu le verifica de mână. Scrie un mic script care iese cu 0 când style.css are încă rândul cu font-family, cu 1 când nu-l are, și lasă bisect să-l ruleze.
```

La `git bisect`, ai verificat singur fiecare commit și ai răspuns good sau bad. Când un
script poate spune asta, **git bisect run** răspunde în locul tău. Rulează scriptul pe
fiecare commit și îi citește codul de ieșire, numărul pe care îl dă înapoi un program
când se termină: 0 înseamnă bun, 1 înseamnă stricat.

Încearcă în locul de joacă. Are repo-ul de exerciții din lecția trecută, al cărui titlu
și-a pierdut culoarea, și un script în folderul personal, `~/colour-check.sh`, cu un
singur rând: `grep -q "color:" colours.css`. `grep -q` nu afișează nimic și doar dă
înapoi 0 când găsește textul, 1 când nu-l găsește. L-a scris un singur `echo`:
`echo 'grep -q "color:" colours.css' > ~/colour-check.sh`.

```playground
broken-colour
```

```bash
git bisect start HEAD v0.1
git bisect run bash ~/colour-check.sh
```

`git bisect start` primește deodată commit-ul stricat și unul bun. Apoi `run` merge
singur până afișează primul commit stricat:

```text
8e50c969097818547d3b628fd1e289bde8e3c6ff is the first bad commit
```

Încheie cu `git bisect reset`, ca înainte.

Un lucru de urmărit: scriptul trebuie să stea **în afara** repository-ului, sau să fie în
fiecare commit. Bisect te duce la commit-uri vechi, iar un script adăugat abia de curând
ar dispărea la jumătatea drumului. De aceea scriptul din locul de joacă stă în folderul tău personal, și al tău
la fel.

---

## Misiune: Lasă scriptul să-l găsească

Scrie-ți propriul script de verificare în folderul home, folosește-l cu bisect ca să găsești commit-ul care a pierdut fontul, apoi încheie bisect-ul. Folderul home nu rulează scripturi direct, deci rulează-l pe al tău cu `bash`.

**Rezultat așteptat**

Git numește primul commit rău, iar tu ești din nou pe `main`.
