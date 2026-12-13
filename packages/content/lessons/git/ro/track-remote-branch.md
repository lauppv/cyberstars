```message
Diego: Am făcut push la branch-ul meu profile-page pe server. Poți să adaugi pe el un rând în profile.html? Ceva de genul <p>Your progress, your badges.</p> sub titlu. Fă push pe același branch, iar eu îl iau cu pull.
```

O clonă primește fiecare branch al serverului, dar doar ca **branch-uri de urmărire**,
de exemplu `origin/profile-page`: o fotografie a branch-ului de pe server. Te poți uita
la o fotografie, dar nu poți face commit-uri pe ea. `git branch -a` arată toate
branch-urile, ale tale și fotografiile (`-a` vine de la „all”, toate):

```bash
git branch -a
```

```text
* main
  remotes/origin/HEAD -> origin/main
  remotes/origin/main
  remotes/origin/profile-page
```

Cele care încep cu `remotes/` sunt fotografiile. `origin/HEAD -> origin/main` spune doar
care e branch-ul principal al serverului. Îl poți ignora.

Ca să lucrezi pe branch-ul serverului, treci pe el după numele simplu, fără `origin/`.
Git vede că nu ai încă un `profile-page` al tău, dar există un `origin/profile-page`,
așa că îți face unul care îl **urmărește** (tracks):

```bash
git switch profile-page
```

```text
Switched to a new branch 'profile-page'
branch 'profile-page' set up to track 'origin/profile-page'.
```

„Urmărește” înseamnă că cele două sunt în pereche, ca doi colegi de bancă: `git status`
le compară, iar `git pull` și `git push` simple pe branch-ul ăsta merg la
`origin/profile-page`, fără să-l numești.

`git branch -vv` arată fiecare branch cu cel pe care îl urmărește, și cu cât e înainte
sau în urmă.

---

## Misiune: Îl ajuți pe Diego

Adaugă rândul `<p>Your progress, your badges.</p>` în `profile.html` pe branch-ul lui
Diego, `profile-page`, fă commit și trimite-l cu push pe același branch de pe server.

**Rezultat așteptat**

`profile-page` de pe server se termină cu commit-ul tău, pus peste al lui Diego, iar
`profile-page` local urmărește `origin/profile-page`.
