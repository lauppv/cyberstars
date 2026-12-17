Un fișier gol este adesea un început: un fișier de notițe pe care îl vei umple, un
marcaj care spune „gata”, un log în care va scrie un program. **touch** creează unul:

Încearcă în folderul de exercițiu de mai jos:

```playground
make
```

```bash
touch ideas.txt
```

`touch` nu afișează nimic. Scrie `ls`: `ideas.txt` e acolo, iar `ls -l ideas.txt`
îi arată mărimea, `0`.

Numește mai multe și le creează pe toate, în orice folder care există:

```playground
several
```

```bash
touch drafts/a.txt drafts/b.txt
```

`ls drafts` le arată pe amândouă: `a.txt` și `b.txt`.

Dacă fișierul există deja, `touch` lasă neatins ce e în el și doar îi mută ora ultimei
schimbări la acum. Asta înseamnă numele lui: atinge fișierul. Programele care refac doar
ce s-a schimbat citesc acea oră, așa că `touch` e și un mod de a spune „tratează
fișierul ăsta ca pe unul nou”.

`touch -d` pune altă oră în loc de acum, scrisă ca o dată:

Scrie întâi `ls -l report.txt` în folderul de exercițiu de mai jos și uită-te la dată, apoi:

```playground
time
```

```bash
touch -d '2026-01-31 09:00' report.txt
```

`ls -l report.txt` arată acum data nouă:

```text
-rw-r--r-- 1 student student 15 Jan 31  2026 report.txt
```

Ce e în el nu s-a schimbat: `cat report.txt` afișează tot `Sales went up.`

Un fișier creat de `touch` este cu adevărat gol: zero bytes. `ls -l` îi arată mărimea
`0`.

---

## Misiune: Gata de umplut

Folderul tău `.cache-sync` există. Creează trei fișiere goale în el: `todo.txt` și
`seen.txt` în `notes`, și `.keep` în `proof`.

**Rezultat așteptat**

Cele trei fișiere există unde spune misiunea și fiecare e gol: zero bytes.
