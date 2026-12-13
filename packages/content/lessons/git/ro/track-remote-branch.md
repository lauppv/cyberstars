```message
Diego: Am făcut push la branch-ul meu profile-page pe server. Poți să adaugi pe el un rând în profile.html? Ceva de genul <p>Your progress, your badges.</p> sub titlu. Fă push pe același branch, iar eu îl iau cu pull.
```

O clonă primește toate branch-urile serverului, dar doar ca **branch-uri
remote-tracking**: `origin/profile-page`, o poză a branch-ului de pe server, pe care nu
poți face commit-uri.

```bash
git branch -a
```

```text
* main
  remotes/origin/HEAD -> origin/main
  remotes/origin/main
  remotes/origin/profile-page
```

Ca să lucrezi pe el, treci pe el cu numele lui simplu. Git vede că nu există un
`profile-page` local, dar există un `origin/profile-page`, și îți face unul care îl
**urmărește**:

```bash
git switch profile-page
```

```text
Switched to a new branch 'profile-page'
branch 'profile-page' set up to track 'origin/profile-page'.
```

„Urmărește” înseamnă că sunt pereche: `git status` le compară, iar `git pull` și
`git push` simple pe branch-ul ăsta merg la `origin/profile-page`, fără să-l numești.

`git branch -vv` afișează fiecare branch cu cel pe care îl urmărește și cu cât e
înainte sau în urma lui.

---

## Misiune: Îl ajuți pe Diego

Adaugă rândul `<p>Your progress, your badges.</p>` în `profile.html` pe branch-ul lui
Diego, `profile-page`, fă commit și trimite-l cu push pe același branch de pe server.

**Rezultat așteptat**

`profile-page` de pe server se termină cu commit-ul tău, pus peste al lui Diego, iar
`profile-page` local urmărește `origin/profile-page`.
