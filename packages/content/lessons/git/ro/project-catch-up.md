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

```repo
{
  "steps": [
    {
      "caption": "Cele două commit-uri ale tale pornesc din Add a lesson about loops. Commit-ul Sofiei e nou pe server.",
      "command": "git fetch",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Fix the heading colour"
        },
        {
          "id": "s2",
          "parents": [
            "s1"
          ],
          "subject": "Add an example list"
        },
        {
          "id": "s1",
          "parents": [
            "c1"
          ],
          "subject": "Add a lesson about lists"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Add a lesson about loops"
        }
      ],
      "branches": {
        "main": "c1",
        "lists": "s2"
      },
      "head": "lists",
      "remotes": {
        "origin/main": "c3"
      }
    },
    {
      "caption": "Commit-urile tale sunt făcute din nou peste al Sofiei. O singură linie dreaptă.",
      "command": "git rebase origin/main",
      "commits": [
        {
          "id": "s4",
          "parents": [
            "s3"
          ],
          "subject": "Add an example list"
        },
        {
          "id": "s3",
          "parents": [
            "c3"
          ],
          "subject": "Add a lesson about lists"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Fix the heading colour"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Add a lesson about loops"
        }
      ],
      "branches": {
        "main": "c1",
        "lists": "s4"
      },
      "head": "lists",
      "remotes": {
        "origin/main": "c3"
      }
    }
  ]
}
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

Asta e `git fetch`. Apoi `git rebase origin/main` răspunde
`Successfully rebased and updated refs/heads/lists.`

Branch-ul tău nu e încă pe server, așa că rebase-ul e sigur: nimeni altcineva nu are
commit-urile astea.

---

## Misiune: Ții pasul

Adu commit-ul Camillei și mută `streak` peste cel mai nou `main` de pe server, fără
commit de merge.

**Rezultat așteptat**

`git log --oneline --graph --all` arată cele două commit-uri ale tale pentru streak
chiar peste `Make the footer smaller`, într-o singură linie dreaptă.
