```message
Lukas: Serverul scrie fișiere de log în proiect, iar .env conține parola bazei de date. Niciunul nu trebuie să ajungă vreodată într-un commit. Poți face ca Git să nu le mai arate?
```

Unele fișiere stau în folderul proiectului, dar nu trebuie să ajungă niciodată în
istoric: loguri scrise de aplicație, fișiere cu parole, fișiere pe care calculatorul le
face singur. Îi poți spune lui Git să le ignore, ca să nici nu le mai arate.

Le scrii într-un fișier numit **.gitignore**, în folderul de sus al repository-ului, câte
un tipar pe rând. Un tipar (pattern) e un nume care poate ține locul mai multor
fișiere:

```text
*.tmp
build/
secrets.txt
```

- `secrets.txt` ignoră orice fișier cu numele ăsta, în orice folder;
- `*.tmp` ignoră orice fișier al cărui nume se termină în `.tmp`. Steluța `*` înseamnă
  „orice”: `notes.tmp`, `a.tmp`, `test-2.tmp`...;
- `build/` ignoră un folder întreg, cu tot ce e în el.

Un fișier ignorat dispare din `git status`, iar `git add .` îl sare. Fișierul e tot în
folderul tău: doar că Git nu se mai uită la el.

`.gitignore` e și el un fișier obișnuit, și îl pui în commit. Așa toată echipa ignoră
aceleași fișiere.

### Cum faci fișierul

Îl poți scrie în panoul de fișiere de lângă terminal, sau chiar din terminal. `printf`
scrie text într-un fișier, iar `\n` începe un rând nou:

```bash
printf '*.tmp\nbuild/\n' > .gitignore
```

Apoi verifică cu `git status`: ce ai scris în listă a dispărut, iar `.gitignore` apare ca
fișier nou.

Încearcă în locul de joacă. Repo-ul lui de exerciții are `notes.tmp`, un folder `build`
și `secrets.txt`, iar `git status` le arată pe toate trei ca neurmărite. Scrie un
`.gitignore` cu cele trei tipare de mai sus, în panoul de fișiere sau cu
`printf '*.tmp\nbuild/\nsecrets.txt\n' > .gitignore`, și întreabă din nou:

```playground
to-ignore
```

```text
On branch main
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	.gitignore

nothing added to commit but untracked files present (use "git add" to track)
```

---

## Misiune: Nevăzute

Fă ca Git să ignore toate fișierele de log ale proiectului, oriunde ar fi, și `.env`.
Fă commit la `.gitignore`.

**Rezultat așteptat**

`git status` spune că folderul de lucru e curat, iar commit-ul tău nou conține
`.gitignore` și nimic altceva.
