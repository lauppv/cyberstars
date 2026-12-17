```message
Oliver: Margaret lipsește din clasament pe main.
Diego: Am reparat asta pe experiments, undeva printre testele mele de temă... Mesajele commit-urilor mele n-au fost prea clare.
```

Uneori vrei un singur commit de pe un branch, nu tot branch-ul. Ca atunci când culegi o
singură cireașă din pom, în loc să rupi toată creanga. **git cherry-pick** copiază un
singur commit pe branch-ul pe care ești:

```bash
git cherry-pick a964b71
```

Git ia schimbarea pe care a făcut-o commit-ul acela și face cu ea un commit nou, cu
același mesaj și același autor, deasupra locului în care ești. Originalul rămâne pe
branch-ul lui.

Ca să găsești id-ul commit-ului, arată commit-urile celuilalt branch: `git log` primește
numele unui branch.

```bash
git log --oneline tests
```

Încearcă în locul de joacă. În repo-ul lui de exerciții, branch-ul `tests` al lui Diego
ține două teste de culori și un singur commit adevărat:

```playground
tests-branch
```

```text
eb8b3e9 Try a blue heading
a964b71 Add kim to the scores
3f2dd18 Try a red heading
```

Pe `main`, `git cherry-pick a964b71` răspunde cu copia, id-ul ei nou și Diego ca autor.
Apoi uită-te la ambele branch-uri:

```bash
git log --oneline --graph --all --decorate -5
```

```text
* 4f4da44 (HEAD -> main) Add kim to the scores
| * eb8b3e9 (tests) Try a blue heading
| * a964b71 Add kim to the scores
| * 3f2dd18 Try a red heading
|/
* 017afad Add a lesson about loops
```

`Add kim to the scores` apare acum de două ori: originalul pe `tests`, care și-a păstrat
toate trei commit-urile, și copia pe `main`.

Copia primește un id nou: aceeași schimbare, dar alt părinte, deci alt id. Și un
cherry-pick poate avea un conflict. Îl rezolvi ca de obicei și termini cu
`git cherry-pick --continue`.

---

## Misiune: Găsește reparația

Adu în `main` doar commit-ul care o adaugă pe margaret.

**Rezultat așteptat**

`main` are un singur commit nou, margaret e în clasament, iar `style.css` a rămas
neschimbat.
