```message
Camille: file2 s-a schimbat mult din martie. Ce commit-uri au atins file2? Doar pe alea.
```

Ca să vezi istoricul unui singur fișier sau folder, dă-i lui `git log` calea lui, după
`--`:

Încearcă în locul de joacă, pe repo-ul de exerciții:

```playground
history
```

```bash
git log --oneline -- lists
```

```text
14fb2b9 Add lists/list2
241de17 Add lists/list1
```

Din cele zece commit-uri ale lui, Git le păstrează doar pe cele două care au schimbat
ceva în `lists`.

La ce folosește `--`? Înseamnă „tot ce urmează e o cale, nu o opțiune sau numele unui
branch”. De cele mai multe ori Git ar ghici și fără el, dar cu `--` comanda înseamnă
mereu același lucru, chiar și când un fișier are același nume ca un branch.

Merg și mai multe căi: `git log -- note1 note2`. Iar celelalte opțiuni se
combină: `git log --author=Camille -- note1` arată commit-urile Camillei în `note1`.

---

## Misiune: Istoria lui file2

Afișează commit-urile care au schimbat `file2`, fiecare pe un rând.

**Rezultat așteptat**

Fiecare commit care a schimbat `file2`, cel mai nou primul, fiecare pe un rând.
