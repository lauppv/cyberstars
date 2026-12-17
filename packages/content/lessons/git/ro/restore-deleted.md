```message
Maya: Aveam un file4, l-a scris Oliver. Cineva l-a șters săptămâna trecută, și încă avem nevoie de el! Poți să-l aduci înapoi, exact cum era, și să faci commit?
```

Un fișier șters într-un commit dispare din folderul tău și din commit-urile de după. Dar
fiecare commit mai vechi îl are încă. Ca să-l aduci înapoi, ai nevoie de ultimul commit
care încă îl avea: cel chiar **de dinaintea** ștergerii.

Încearcă fiecare pas în locul de joacă. În repo-ul lui de exerciții, Camille a șters
`note2`, iar Diego a făcut un commit după ea:

```playground
deleted
```

Întâi găsește ștergerea. `git log` cu calea fișierului arată commit-urile care l-au
schimbat, ștergerea prima:

```bash
git log --oneline -- note2
```

```text
42d087c Remove note2
2580377 Change note2
a9aeef2 Add note2
```

Când fișierul s-a schimbat de multe ori, `--diff-filter=D` arată doar commit-urile care
l-au șters (`D` de la „deleted”). Apoi ia fișierul din commit-ul de dinaintea ștergerii,
cu `~1`, cum ai făcut cu `git restore --source`:

```bash
git restore --source=42d087c~1 note2
```

Citește-l așa: „adu înapoi `note2` cum era cu un commit înainte de
`42d087c`”. Fișierul revine în folderul tău ca fișier nou, gata pentru `git add` și
commit: `git status --short` îl arată ca `?? note2`.

---

## Misiune: file4, întoarce-te

Adu `file4` înapoi exact cum era înainte să fie șters și fă commit.

**Rezultat așteptat**

Cel mai nou commit adaugă `file4` înapoi, la fel ca versiunea lui Oliver.
