```message
Camille: Am dat push la un footer mai mic cât lucrai tu. Îți poți aduce branch-ul la zi înainte să-l lansezi? O linie dreaptă, cum îi place Mayei.
```

Cât timp ai construit funcția, echipa a tot dat push. Înainte să lansezi, branch-ul tău
trebuie să pornească din cel mai nou `main`, ca să-ți poți testa munca împreună cu a
lor.

Știi deja ambele jumătăți:

- `git fetch` descarcă noile commit-uri ale echipei în `origin/main`;
- `git rebase` îți mută branch-ul deasupra unui commit mai nou.

Poți face rebase direct pe `origin/main`, fără să atingi deloc `main`-ul tău:

```bash
git fetch
git rebase origin/main
```

Încearcă în locul de joacă. În repo-ul lui de exerciții, branch-ul tău `lists` are două
commit-uri, iar Sofia a făcut între timp push la o reparație pe `main`:

```playground
behind-lists
```

```text
From /home/student/server/practice
   017afad..21320f5  main       -> origin/main
```

Asta e `git fetch`. Acum istoricul are două linii, a ta și a Sofiei:

```bash
git log --oneline --graph --all --decorate -4
```

```text
* 21320f5 (origin/main, origin/HEAD) Fix the heading colour
| * f16ba9a (HEAD -> lists) Add an example list
| * 4917e06 Add a lesson about lists
|/
* 017afad (main) Add a lesson about loops
```

Apoi `git rebase origin/main` răspunde
`Successfully rebased and updated refs/heads/lists.`, iar aceeași comandă arată o singură
linie dreaptă, cu cele două commit-uri ale tale peste al Sofiei:

```text
* c601e61 (HEAD -> lists) Add an example list
* 4a2c854 Add a lesson about lists
* 21320f5 (origin/main, origin/HEAD) Fix the heading colour
* 017afad (main) Add a lesson about loops
```

Branch-ul tău nu e încă pe server, așa că rebase-ul e sigur: nimeni altcineva nu are
commit-urile astea.

---

## Misiune: Ții pasul

Adu commit-ul Camillei și mută `streak` peste cel mai nou `main` de pe server, fără
commit de merge.

**Rezultat așteptat**

`git log --oneline --graph --all` arată cele două commit-uri ale tale pentru streak
chiar peste `Make the footer smaller`, într-o singură linie dreaptă.
