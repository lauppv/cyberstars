```message
Diego: Ai schimbat index.html și style.css pentru linkurile din footer, nu? Fă-le commit pe amândouă împreună. Și lasă notes.txt în pace, alea sunt doar notițele tale.
```

Când fiecare schimbare din fișierele pe care Git le urmărește deja trebuie să intre în
următorul commit, câte un `git add` pentru fiecare fișier înseamnă mult de scris.
**git commit -a** pune în staging fiecare schimbare din fișierele urmărite și le face
commit, într-un singur pas:

```bash
git commit -a -m "Link the about and contact pages"
```

Cele două opțiuni se unesc în `-am`:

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

- `-a` nu adaugă niciodată un fișier **nou**. Git încă nu-l urmărește, așa că un
  fișier nou are mereu nevoie mai întâi de `git add`. Aici asta te ajută: notițele
  tale rămân pe dinafară.
- `-a` ia **fiecare** schimbare din fișierele urmărite. Rulează mai întâi
  `git status`, ca să nu intre nimic din greșeală.

---

## Misiune: Amândouă deodată

Fă commit la schimbările tale din `index.html` și `style.css` într-un singur commit,
cu o singură comandă, fără `git add`. `notes.txt` trebuie să rămână în afara lui Git.

**Rezultat așteptat**

Cel mai nou commit conține `index.html` și `style.css`, iar `notes.txt` e tot un
fișier pe care Git nu-l urmărește.
