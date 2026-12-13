```message
Lukas: Luna trecută a scăpat de două ori un console.log într-un commit. Așa că am scris un hook care îl refuză, e în hooks/pre-commit. Pornește-l în repository-ul tău, apoi fă commit la pagina de quiz. Încă are un console.log, o să vezi.
```

Un **hook** e un script pe care Git îl rulează la un anumit moment din munca lui.
`pre-commit` rulează înainte de fiecare commit: când se termină cu o eroare (un cod de
ieșire diferit de 0), Git nu face commit-ul.

```bash
#!/bin/bash
# Lukas: refuses a commit that adds a console.log line
if git diff --cached | grep -q '^+.*console\.log'; then
  echo "No console.log in commits, please"
  exit 1
fi
```

Git caută hook-urile în `.git/hooks`, dar folderul ăla nu intră în commit-uri, deci nu
poate fi împărțit cu echipa. Așa că echipele își țin hook-urile în repository, aici în
`hooks/`, și îi spun lui Git să caute acolo, în fiecare clonă:

```bash
git config core.hooksPath hooks
```

Un hook trebuie să fie executabil. Lukas l-a pus așa în commit; la unul de-al tău, rulează
`chmod +x hooks/pre-commit`.

Un hook e o plasă de siguranță, nu un zid: `git commit --no-verify` îl sare, pentru
rarele dăți când chiar asta vrei.

---

## Misiune: Hook-ul la lucru

Pornește hook-urile echipei în repository-ul ăsta. Apoi fă commit la pagina de quiz din
`quiz/`: când hook-ul o refuză, scoate rândul cu `console.log` și fă din nou commit.

**Rezultat așteptat**

Hook-ul ți-a refuzat prima încercare cu mesajul lui, iar cel mai nou commit are quiz-ul
fără niciun `console.log`.
