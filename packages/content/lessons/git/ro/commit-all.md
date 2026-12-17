```message
Diego: Ai schimbat file1 și file2 pentru linkuri, nu? Fă-le commit pe amândouă împreună. Și lasă file5 în pace, alea sunt doar notițele tale.
```

Uneori fiecare schimbare pe care ai făcut-o își are locul în următorul commit. Să scrii
`git add` pentru fiecare fișier e atunci multă muncă. **git commit -a** face ambii pași
deodată: pune în staging fiecare schimbare din fișierele pe care Git le urmărește deja
și le pune în commit. `a` vine de la „all” (tot).

```bash
git commit -a -m "Change two notes"
```

Două opțiuni scurte se pot lipi într-una: `-a -m` devine `-am`.

```bash
git commit -am "Change two notes"
```

Iată ce face, într-un repo de exerciții unde s-au schimbat două fișiere urmărite, iar un
fișier nou, `note4`, ține notițele cuiva:

```places
{
  "steps": [
    {
      "caption": "S-au schimbat două fișiere urmărite, iar note4 e nou.",
      "folder": [
        "note1",
        "note2",
        "note4"
      ],
      "staged": [],
      "history": [
        "Change note2"
      ]
    },
    {
      "caption": "-a ia doar schimbările din fișierele urmărite. Fișierul nou rămâne unde e.",
      "command": "git commit -am \"Change two notes\"",
      "folder": [
        "note4"
      ],
      "staged": [],
      "history": [
        "Change two notes",
        "Change note2"
      ]
    }
  ]
}
```

Încearcă în locul de joacă, pe repo-ul acela de exerciții. Rulează întâi `git status`,
apoi commit-ul, apoi din nou `git status`:

```playground
two-and-new
```

```text
[main 785e0d9] Change two notes
 2 files changed, 2 insertions(+), 2 deletions(-)
```

Ambele fișiere schimbate au intrat în commit, iar ultimul `git status` arată încă
`note4` la "Untracked files". Id-ul tău e altul, pentru că ai făcut commit-ul în alt
moment.

Două lucruri de ținut minte:

- `-a` nu ia niciodată un fișier **nou**. Git nu-l urmărește încă, așa că un fișier nou
  are mereu nevoie întâi de propriul `git add`. Asta te ajută când fișierul nou sunt
  doar niște notițe;
- `-a` ia **fiecare** schimbare din fișierele urmărite de Git, chiar și pe cele pe care
  le-ai uitat. Rulează întâi `git status`, ca să nu intre nimic din greșeală.

---

## Misiune: Amândouă deodată

Fă commit la schimbările tale din `file1` și `file2` într-un singur commit, cu o
singură comandă, fără `git add`. `file5` trebuie să rămână în afara lui Git.

**Rezultat așteptat**

Cel mai nou commit conține `file1` și `file2`, iar `file5` e tot un
fișier pe care Git nu-l urmărește.
