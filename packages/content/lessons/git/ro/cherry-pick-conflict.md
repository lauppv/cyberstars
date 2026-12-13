```message
Lukas: Branch-ul release-2.0 are nevoie de fix-ul lui Oliver de pe main pentru footer, cel care adaugă anul. Dar eu am pus versiunea în același footer pe branch-ul de release, așa că o să se bată cap în cap. Păstrează-le pe amândouă: "Made by the CyberStars team, 2026 · v2.0".
```

Un cherry-pick pune schimbarea unui commit deasupra altui branch. Când branch-ul acela a
schimbat aceleași rânduri, se oprește cu un conflict, exact ca un merge:

```text
CONFLICT (content): Merge conflict in index.html
error: could not apply 6a4b918... Add the year to the footer
```

Știi restul: repari fișierul, ștergi marcajele, îi dai `git add`. Apoi, ca la un rebase,
îi spui să continue:

```bash
git cherry-pick --continue
```

Face commit-ul, cu mesajul și autorul originale. Dacă te răzgândești,
`git cherry-pick --abort` pune branch-ul înapoi cum era.

Părțile din marcaje: `HEAD` e branch-ul pe care ești, aici branch-ul versiunii, iar
cealaltă parte e commit-ul pe care îl culegi.

---

## Misiune: Fix-ul pe release

Pe `release-2.0`, fă cherry-pick la commit-ul lui Oliver `Add the year to the footer`
de pe `main` și fă footer-ul să spună `Made by the CyberStars team, 2026 · v2.0`.

**Rezultat așteptat**

`release-2.0` se termină cu commit-ul lui Oliver, iar footer-ul lui e
`<footer>Made by the CyberStars team, 2026 · v2.0</footer>`, fără marcaje.
