```message
Camille: file2 e dark acum, și eu n-am cerut asta! Poți să-l pui cum era chiar înainte să devină dark? Pe file1 lasă-l, acolo dark e bine.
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

## Misiune: file2 înainte de dark

Găsește commit-ul care a făcut `file2` dark și pune `file2` cum era chiar înainte de el. Fă commit cu schimbarea. `file1` rămâne cum e.

**Rezultat așteptat**

Commit-ul tău nou schimbă doar `file2`, înapoi la ce scria înainte de dark.
