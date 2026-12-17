```message
Lukas: Luna trecută a scăpat de două ori un console.log într-un commit. Așa că am scris un hook care îl refuză, e în hooks/pre-commit. Pornește-l în repository-ul tău, apoi fă commit la pagina de quiz. Încă are un console.log, o să vezi.
```

Un **hook** e un script pe care Git îl rulează singur, într-un anumit moment al muncii
lui, ca o alarmă care sună la o oră fixă. Hook-ul `pre-commit` rulează chiar înainte de
fiecare commit („pre” înseamnă înainte). Dacă scriptul se termină cu o eroare, Git nu
face commit-ul. Așa că un hook poate opri greșelile înainte să ajungă în istoric.

Iată hook-ul lui Lukas:

```bash
#!/bin/bash
# Lukas: refuses a commit that adds a console.log line
if git diff --cached | grep -q '^+.*console\.log'; then
  echo "No console.log in commits, please"
  exit 1
fi
```

Rând cu rând:

- `#!/bin/bash` spune că fișierul e un script bash, ca cele din cursul de Linux;
- rândul cu `#` e un comentariu pentru oameni;
- `git diff --cached` afișează ce e în staging, iar `grep -q` caută în el, în liniște,
  un rând adăugat (`^+`) care conține `console.log`;
- dacă găsește unul, scriptul afișează un mesaj și se termină cu `exit 1`. Orice cod de
  ieșire diferit de 0 înseamnă „ceva nu e în regulă”, așa că Git oprește commit-ul.

Git caută hook-urile în `.git/hooks`. Dar folderul ăla nu intră niciodată într-un
commit, așa că un hook de acolo nu poate fi împărțit cu echipa. De aceea echipele își
țin hook-urile chiar în repository, aici într-un folder numit `hooks/`, și îi spun lui
Git să caute acolo, o dată în fiecare clonă:

```bash
git config core.hooksPath hooks
```

Un hook trebuie să fie executabil, adică să aibă voie să ruleze ca program. Lukas l-a
pus în commit așa. Pentru un hook al tău, rulează `chmod +x hooks/pre-commit`.

Încearcă un hook în locul de joacă. Repo-ul lui de exerciții ține unul în
`hooks/pre-commit`, care refuză un rând adăugat cu `TODO` în el, iar `lessons/lists.md`
mai are unul. Pornește hook-urile, apoi încearcă să-i faci commit:

```playground
todo-hook
```

```bash
git config core.hooksPath hooks
git add lessons
git commit -m "Add a lesson about lists"
```

```text
Finish the TODO first, please
```

Hook-ul și-a afișat mesajul, iar Git n-a făcut niciun commit: `git status --short` arată
tot `A  lessons/lists.md`, în staging, așteptând. Scoate rândul cu `TODO`
(`sed -i '/TODO/d' lessons/lists.md` șterge fiecare rând cu `TODO`), dă-i din nou
`git add` fișierului, și commit-ul trece.

Un hook e o plasă de siguranță, nu un zid: `git commit --no-verify` sare peste el, pentru
rarele dăți când chiar asta vrei.

---

## Misiune: Hook-ul la lucru

Pornește hook-urile echipei în repository-ul ăsta. Apoi fă commit la pagina de quiz din
`quiz/`: când hook-ul o refuză, scoate `console.log` și fă din nou commit. `quiz.js` are
un singur rând: `cat quiz/quiz.js` ți-l arată, iar `echo` îl poate scrie din nou fără
partea care trebuie să plece.

**Rezultat așteptat**

Hook-ul ți-a refuzat prima încercare cu mesajul lui, iar cel mai nou commit are quiz-ul
fără niciun `console.log`.
