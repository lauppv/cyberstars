Un fișier gol este adesea un început: un fișier de notițe pe care îl vei umple, un
marcaj care spune „gata”, un log în care va scrie un program. **touch** creează unul:

```bash
touch ideas.txt
```

Numește mai multe și le creează pe toate, în orice folder care există:

```bash
touch drafts/a.txt drafts/b.txt
```

Dacă fișierul există deja, `touch` lasă neatins ce e în el și doar îi mută ora ultimei
schimbări la acum. Asta înseamnă numele lui: atinge fișierul. Programele care refac doar
ce s-a schimbat citesc acea oră, așa că `touch` e și un mod de a spune „tratează
fișierul ăsta ca pe unul nou”.

`touch -d` pune altă oră în loc de acum, scrisă ca o dată:

```bash
touch -d '2026-01-31 09:00' report.txt
```

Un fișier creat de `touch` este cu adevărat gol: zero bytes. `ls -l` îi arată mărimea
`0`.

---

## Misiune: Gata de umplut

Folderul tău `.cache-sync` există. Creează trei fișiere goale în el: `todo.txt` și
`seen.txt` în `notes`, și `.keep` în `proof`.

**Rezultat așteptat**

Cele trei fișiere există unde spune misiunea și fiecare e gol: zero bytes.
