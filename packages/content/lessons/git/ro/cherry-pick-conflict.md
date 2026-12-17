```message
Lukas: Branch-ul release-2.0 are nevoie de fix-ul lui Oliver de pe main pentru footer, cel care adaugă anul. Dar eu am pus versiunea în același footer pe branch-ul de release, așa că o să se bată cap în cap. Păstrează-le pe amândouă: în footer.html să scrie "Made by the CyberStars team, 2026 · v2.0".
```

Un cherry-pick pune schimbarea unui commit deasupra altui branch. Când branch-ul acela a
schimbat aceleași rânduri, se oprește cu un conflict, exact ca un merge. Încearcă în
locul de joacă: în repo-ul lui de exerciții, Lukas a pus versiunea în rândul de salut al
paginii principale pe un branch `release`, iar Camille a reparat același rând pe `main`.
Pe `release`, rulează `git cherry-pick main`. Printre sfaturile lui Git, rândurile astea
două spun ce s-a întâmplat:

```playground
release
```

```text
CONFLICT (content): Merge conflict in home.html
error: could not apply b4d1002... Fix the hello line
```

Știi restul: faci fișierul să spună ce trebuie, fără marcaje, și îi dai `git add`. Un
fișier de un rând îl scrii din nou întreg, cu `echo "rândul" > fișier`. Apoi, ca la un
rebase, îi spui să continue:

```bash
git cherry-pick --continue
```

Face commit-ul, cu mesajul și autorul originale. Dacă te răzgândești,
`git cherry-pick --abort` pune branch-ul înapoi cum era.

Părțile din marcaje: `HEAD` e branch-ul pe care ești, aici branch-ul versiunii, iar
cealaltă parte e commit-ul pe care îl culegi. În locul de joacă, `cat home.html` le
arată:

```text
<<<<<<< HEAD
<h1>Practice</h1> <p>Try anything here. v1.0</p>
=======
<h1>Practice</h1> <p>Try anything here, nothing breaks.</p>
>>>>>>> b4d1002 (Fix the hello line)
```

---

## Misiune: Fix-ul pe release

Pe `release-2.0`, fă cherry-pick la commit-ul lui Oliver `Add the year to the footer`
de pe `main` și fă `footer.html` să spună `Made by the CyberStars team, 2026 · v2.0`.

**Rezultat așteptat**

`release-2.0` se termină cu commit-ul lui Oliver, iar în `footer.html` scrie
`Made by the CyberStars team, 2026 · v2.0`, fără marcaje.
