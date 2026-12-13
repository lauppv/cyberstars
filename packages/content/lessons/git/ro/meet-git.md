Bine ai venit în echipă. Ești cel mai nou programator de la CyberStars, site-ul pe
care oamenii învață să programeze. De azi lucrezi chiar la site, alături de șase
colegi.

```team

```

```message
Maya: Salut și bine ai venit! Înainte să schimbi ceva, aruncă o privire prin istoricul proiectului. Îți spune cine ce a construit.
```

Mulți oameni schimbă aceleași fișiere în fiecare zi. Cum știe echipa cine ce a
schimbat? Cum recuperează o versiune veche când ceva se strică? Folosesc **Git**.

Git e un program care ține istoricul unui proiect. De fiecare dată când cineva își
salvează munca în Git, Git păstrează o poză cu toate fișierele din acel moment. Poza
asta se numește **commit**. Un commit ține minte și cine l-a făcut, când, și un mesaj
scurt care spune de ce.

Folderul de care are grijă Git se numește **repository**, pe scurt „repo”. Terminalul
se deschide în repo-ul echipei, `cyberstars`. Deasupra terminalului îi vezi istoricul
ca un graf: fiecare punct e un commit, iar cel mai nou e sus.

### Cum citești istoricul

`git log` afișează istoricul, cu cel mai nou commit primul:

```bash
git log
```

```text
commit 9f2c41d07be8a3e5c1d6f0a2b4e8c7d1a3f5e9b2
Author: Lena Fischer <lena@example.com>
Date:   Mon Feb 9 10:20:00 2026 +0000

    Fix the login button
```

Fiecare commit are patru părți:

- un **id**, șirul lung de litere și cifre. Nu există două commit-uri cu același id,
  așa că echipa îl folosește ca să vorbească despre un commit anume;
- **autorul**, persoana care l-a făcut;
- **data**;
- **mesajul**, un rând despre ce face commit-ul.

Fiecare comandă Git începe cu `git`, urmat de numele comenzii: `git log`,
`git status`, `git commit`. Le înveți pe rând.

---

## Misiune: Cunoaște echipa

Înainte să schimbi ceva, cunoaște proiectul. Afișează tot istoricul din `cyberstars`
și află cine a pornit site-ul și cine a adăugat clasamentul (leaderboard).

**Rezultat așteptat**

Vezi șase commit-uri, de la primul, jos, până la cel mai nou, sus, fiecare cu autorul
lui.
