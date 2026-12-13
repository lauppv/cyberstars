Orice treabă începe cu folderele ei: unul pentru cod, unul pentru date, unul pentru
rezultate. **mkdir** (make directory) le creează.

```bash
mkdir reports
```

Numește mai multe și le creează pe toate:

```bash
mkdir drafts photos music
```

O cale creează un folder în altul, dar numai dacă cel de deasupra există deja:

```bash
mkdir trip/photos
```

```text
mkdir: cannot create directory 'trip/photos': No such file or directory
```

`-p` (parents) creează toate folderele care lipsesc pe drum și nu spune nimic când
folderul există deja:

```bash
mkdir -p trip/photos/day-1
```

Shell-ul poate și să scrie o listă pentru tine, cu **acolade**: `trip/{photos,maps}`
devine `trip/photos trip/maps` înainte ca `mkdir` să vadă ceva, așa că asta le creează
pe amândouă:

```bash
mkdir -p trip/{photos,maps}
```

Fără spații între acolade, altfel shell-ul le citește ca pe cuvinte separate.

Un nume care începe cu punct creează un folder ascuns, ca orice nume ascuns: un `ls`
simplu nu îl arată.

---

## Misiune: Un loc al tău

Până acum doar te-ai uitat. De aici înainte vei strânge ce găsești și îți trebuie un
loc pe acest server, sub un nume la care nimeni nu se uită de două ori.

În folderul tău acasă, creează un folder ascuns `.cache-sync` cu trei foldere în el:
`notes`, `proof` și `tools`. Folosește cât mai puține comenzi.

**Rezultat așteptat**

`.cache-sync` există în folderul tău acasă, iar în el `notes`, `proof` și `tools`.
