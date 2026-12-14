```message
Maya: Diego a șters contact.html săptămâna trecută, dar încă avem nevoie de el! Poți să-l aduci înapoi, exact cum l-a scris Oliver, și să-i faci commit?
```

Un fișier șters într-un commit dispare din folderul tău și din commit-urile de după. Dar
fiecare commit mai vechi îl are încă. Ca să-l aduci înapoi, ai nevoie de ultimul commit
care încă îl avea: cel chiar **de dinaintea** ștergerii.

Încearcă fiecare pas în locul de joacă. În repo-ul lui de exerciții, Camille a șters
lecția despre bucle, `lessons/loops.md`, iar Diego a făcut un commit după ea:

```playground
deleted
```

Întâi găsește ștergerea. `git log` cu calea fișierului arată commit-urile care l-au
schimbat, ștergerea prima:

```bash
git log --oneline -- lessons/loops.md
```

```text
cb97b02 Remove the loops lesson
017afad Add a lesson about loops
```

Când fișierul s-a schimbat de multe ori, `--diff-filter=D` arată doar commit-urile care
l-au șters (`D` de la „deleted”). Apoi ia fișierul din commit-ul de dinaintea ștergerii,
cu `~1`, cum ai făcut cu `git restore --source`:

```bash
git restore --source=cb97b02~1 lessons/loops.md
```

Citește-l așa: „adu înapoi `lessons/loops.md` cum era cu un commit înainte de
`cb97b02`”. Fișierul revine în folderul tău ca fișier nou, gata pentru `git add` și
commit: `git status --short` îl arată ca `?? lessons/loops.md`.

---

## Misiune: Pagina de contact se întoarce

Adu `contact.html` înapoi exact cum era înainte să fie șters și fă-i commit.

**Rezultat așteptat**

Cel mai nou commit adaugă înapoi `contact.html`, la fel ca versiunea lui Oliver.
