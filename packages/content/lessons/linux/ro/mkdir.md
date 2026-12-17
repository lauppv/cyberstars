Orice treabă începe cu folderele ei: unul pentru cod, unul pentru date, unul pentru
rezultate. **mkdir** (make directory) le creează.

Încearcă în folderul de exercițiu de mai jos:

```playground
make
```

```bash
mkdir reports
```

`mkdir` nu afișează nimic când reușește. Scrie `ls` și `reports` e acolo.

Numește mai multe și le creează pe toate:

```playground
several
```

```bash
mkdir drafts photos music
```

`ls` arată acum trei foldere noi: `drafts`, `music` și `photos`.

O cale creează un folder în altul, dar numai dacă cel de deasupra există deja:

```bash
mkdir trip/photos
```

```text
mkdir: cannot create directory 'trip/photos': No such file or directory
```

`-p` (parents) creează toate folderele care lipsesc pe drum și nu spune nimic când
folderul există deja:

Încearcă pe amândouă în folderul de exercițiu de mai jos: întâi `mkdir trip/photos`, care dă eroarea de mai sus, apoi:

```playground
parents
```

```bash
mkdir -p trip/photos/day-1
```

De data asta nicio eroare: s-au creat `trip`, `trip/photos` și `day-1`. `tree trip` le desenează:

```text
trip
`-- photos
    `-- day-1

3 directories, 0 files
```

Rulează din nou același `mkdir -p`: nu spune nimic, pentru că folderele există deja.

Shell-ul poate și să scrie o listă pentru tine, cu **acolade**: `trip/{photos,maps}`
devine `trip/photos trip/maps` înainte ca `mkdir` să vadă ceva, așa că asta le creează
pe amândouă:

```playground
braces
```

```bash
mkdir -p trip/{photos,maps}
```

`ls trip` arată `maps` și `photos`. O comandă, două foldere.

Fără spații între acolade, altfel shell-ul le citește ca pe cuvinte separate. Încearcă
`mkdir -p trip/{a, b}` în același folder de exercițiu: shell-ul o împarte în `trip/{a,`
și `b}`. `ls` arată un folder ciudat `b}` lângă `trip`, iar `ls trip` arată `{a,`.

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
