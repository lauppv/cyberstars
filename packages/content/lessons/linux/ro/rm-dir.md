Un folder întreg poate pleca dintr-o singură comandă, și tocmai de aceea oamenii au
grijă cu ea.

**rmdir** (remove directory) șterge un folder doar dacă e gol. Dacă a rămas ceva în el,
refuză:

Încearcă în folderul de exercițiu de mai jos:

```playground
rmdir
```

```bash
rmdir old-drafts
```

```text
rmdir: failed to remove 'old-drafts': Directory not empty
```

`old-drafts` conține încă `plan.txt`, așa că rămâne. Folderul `empty` nu conține
nimic: `rmdir empty` îl șterge fără un cuvânt, iar `ls` arată doar `old-drafts`.

Asta îl face pe `rmdir` cel sigur: nu poate lua nimic cu el.

Un folder cu fișiere în el pleacă cu `rm -r` (recursive): folderul și tot ce e sub el,
la orice adâncime.

În folderul de exercițiu de mai jos, `tree old-project` arată întâi ce va pleca:
trei fișiere în trei foldere. Apoi:

```playground
recursive
```

```bash
rm -r old-project
```

`ls` arată doar `notes.txt`: `old-project` a plecat cu tot ce era sub el.

`rm -rf` adaugă `-f` (force): nicio întrebare, nicio plângere despre un fișier care nu
există. E cea mai periculoasă comandă pe care o scriu majoritatea oamenilor, pentru că o
cale greșită șterge copacul greșit. Citește calea de două ori înainte să apeși Enter și
preferă `rm -ri` când nu ești sigur: întreabă despre fiecare fișier.

---

## Misiune: Două foldere în plus

`.cache-sync` are două foldere de care nu mai ai nevoie: `old-empty`, care nu conține
nimic, și `scratch`, care e plin de fișiere de test.

Șterge-le pe amândouă. Păstrează `notes`, `proof` și `tools`.

**Rezultat așteptat**

`old-empty` și `scratch` au dispărut, iar `notes`, `proof` și `tools` sunt tot în
`.cache-sync`.
