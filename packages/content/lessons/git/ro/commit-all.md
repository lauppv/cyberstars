```message
Diego: Ai schimbat index.html și style.css pentru linkurile din footer, nu? Fă-le commit pe amândouă împreună. Și lasă notes.txt în pace, alea sunt doar notițele tale.
```

Uneori fiecare schimbare pe care ai făcut-o își are locul în următorul commit. Să scrii
`git add` pentru fiecare fișier e atunci multă muncă. **git commit -a** face ambii pași
deodată: pune în staging fiecare schimbare din fișierele pe care Git le urmărește deja
și le pune în commit. `a` vine de la „all” (tot).

```bash
git commit -a -m "Link the about and contact pages"
```

Două opțiuni scurte se pot lipi într-una: `-a -m` devine `-am`.

```bash
git commit -am "Link the about and contact pages"
```

```places
{
  "steps": [
    {
      "caption": "Două fișiere urmărite s-au schimbat, iar notes.txt e nou.",
      "folder": [
        "index.html",
        "style.css",
        "notes.txt"
      ],
      "staged": [],
      "history": [
        "Add the about page"
      ]
    },
    {
      "caption": "-a ia doar schimbările din fișierele urmărite. Fișierul nou rămâne unde e.",
      "command": "git commit -am \"Link the about and contact pages\"",
      "folder": [
        "notes.txt"
      ],
      "staged": [],
      "history": [
        "Link the about and contact pages",
        "Add the about page"
      ]
    }
  ]
}
```

Două lucruri de ținut minte:

- `-a` nu ia niciodată un fișier **nou**. Git nu-l urmărește încă, așa că un fișier nou
  are mereu nevoie întâi de propriul `git add`. Aici asta te ajută: notițele tale rămân
  pe dinafară;
- `-a` ia **fiecare** schimbare din fișierele urmărite de Git, chiar și pe cele pe care
  le-ai uitat. Rulează întâi `git status`, ca să nu intre nimic din greșeală.

---

## Misiune: Amândouă deodată

Fă commit la schimbările tale din `index.html` și `style.css` într-un singur commit,
cu o singură comandă, fără `git add`. `notes.txt` trebuie să rămână în afara lui Git.

**Rezultat așteptat**

Cel mai nou commit conține `index.html` și `style.css`, iar `notes.txt` e tot un
fișier pe care Git nu-l urmărește.
