```message
Maya: Stai, nu da push la asta! Pull-ul tău a făcut un commit "Merge branch 'main' of...". Nouă ne place un istoric drept pe main: commit-ul tău peste al lui Oliver. Refă-l, apoi dă push.
```

Când `main`-ul tău și al serverului s-au mutat amândouă, un pull simplu face un commit de
merge. E corect, dar într-o echipă ocupată `main` se umple de commit-uri de merge care nu
spun nimic folositor.

`git pull --rebase` o face altfel. Îți dă la o parte commit-urile pentru o clipă, aduce
`main` la nivelul serverului, apoi îți pune commit-urile înapoi **deasupra**, unul câte
unul. E ca atunci când lași pe cineva să treacă înaintea ta la coadă: intră el, iar tu
stai imediat în spatele lui.

Încearcă în locul de joacă. În repo-ul lui de exerciții, ca în lecția trecută, ai făcut
commit la o pagină de contact, iar Lukas a făcut push la o schimbare în README. Dă întâi
fetch, ca să vezi cele două linii:

```playground
diverged
```

```bash
git fetch
git log --oneline --graph --all --decorate -3
```

```text
* 8b6cc2b (origin/main, origin/HEAD) Say who to ask for help
| * 61728fc (HEAD -> main) Add the contact page
|/
* 017afad Add a lesson about loops
```

Ambele commit-uri pornesc din `017afad`. Un pull simplu le-ar uni cu un commit de merge.
Rulează în schimb `git pull --rebase`:

```text
Rebasing (1/1)
Successfully rebased and updated refs/heads/main.
```

Uită-te din nou la istoric:

```bash
git log --oneline --graph --all --decorate -3
```

```text
* 933650d (HEAD -> main) Add the contact page
* 8b6cc2b (origin/main, origin/HEAD) Say who to ask for help
* 017afad Add a lesson about loops
```

Acum e o singură linie dreaptă: commit-ul lui Lukas, al tău chiar deasupra și niciun
commit de merge.

Commit-ul tău primește un id nou, pentru că i s-a schimbat părintele (ține minte: id-ul
e calculat din tot ce e în commit, inclusiv părintele). Dar conține aceeași schimbare și
același mesaj. După asta, `git push` trece fără commit de merge.

Rebase-ul îți rescrie commit-urile, așa că folosește-l doar pe commit-uri care nu sunt
încă trimise pe server. Aici nu sunt niciodată: dai pull pentru că push-ul ți-a fost
refuzat, sau înainte să faci push.

`git config --global pull.rebase true` face ca fiecare `git pull` să facă rebase, ca să
nu mai trebuiască să-l scrii.

---

## Misiune: O linie dreaptă

Scapă de commit-ul tău de merge, adu commit-ul lui Oliver cu al tău deasupra și trimite rezultatul pe server.

**Rezultat așteptat**

`main` de pe server se termină cu commit-ul lui Oliver și apoi cu al tău, și nu are niciun commit de merge.
