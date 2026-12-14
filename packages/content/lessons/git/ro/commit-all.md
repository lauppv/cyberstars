```message
Diego: Ai schimbat index.html și style.css pentru linkurile din footer, nu? Fă-le commit pe amândouă împreună. Și lasă notes.txt în pace, alea sunt doar notițele tale.
```

Uneori fiecare schimbare pe care ai făcut-o își are locul în următorul commit. Să scrii
`git add` pentru fiecare fișier e atunci multă muncă. **git commit -a** face ambii pași
deodată: pune în staging fiecare schimbare din fișierele pe care Git le urmărește deja
și le pune în commit. `a` vine de la „all” (tot).

```bash
git commit -a -m "Make the home page green"
```

Două opțiuni scurte se pot lipi într-una: `-a -m` devine `-am`.

```bash
git commit -am "Make the home page green"
```

Iată ce face, într-un repo de exerciții unde s-au schimbat două fișiere urmărite, iar un
fișier nou, `todo.txt`, ține notițele cuiva:

```places
{
  "steps": [
    {
      "caption": "S-au schimbat două fișiere urmărite, iar todo.txt e nou.",
      "folder": [
        "colours.css",
        "home.html",
        "todo.txt"
      ],
      "staged": [],
      "history": [
        "Add a lesson about loops"
      ]
    },
    {
      "caption": "-a ia doar schimbările din fișierele urmărite. Fișierul nou rămâne unde e.",
      "command": "git commit -am \"Make the home page green\"",
      "folder": [
        "todo.txt"
      ],
      "staged": [],
      "history": [
        "Make the home page green",
        "Add a lesson about loops"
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
[main 236b33b] Make the home page green
 2 files changed, 2 insertions(+), 2 deletions(-)
```

Ambele fișiere schimbate au intrat în commit, iar ultimul `git status` arată încă
`todo.txt` la "Untracked files". Id-ul tău e altul, pentru că ai făcut commit-ul în alt
moment.

Două lucruri de ținut minte:

- `-a` nu ia niciodată un fișier **nou**. Git nu-l urmărește încă, așa că un fișier nou
  are mereu nevoie întâi de propriul `git add`. Asta te ajută când fișierul nou sunt
  doar niște notițe;
- `-a` ia **fiecare** schimbare din fișierele urmărite de Git, chiar și pe cele pe care
  le-ai uitat. Rulează întâi `git status`, ca să nu intre nimic din greșeală.

---

## Misiune: Amândouă deodată

Fă commit la schimbările tale din `index.html` și `style.css` într-un singur commit,
cu o singură comandă, fără `git add`. `notes.txt` trebuie să rămână în afara lui Git.

**Rezultat așteptat**

Cel mai nou commit conține `index.html` și `style.css`, iar `notes.txt` e tot un
fișier pe care Git nu-l urmărește.
