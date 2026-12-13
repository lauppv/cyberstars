```message
Maya: Văd notes.txt în zona ta de staging. Sunt notițele tale, nu? Nu au ce căuta în proiect. Scoate-le din commit, dar nu le șterge.
```

`git add .` e rapid, și uneori pune în cutie un fișier pe care nu-l voiai acolo. Nicio
problemă: înainte de commit, îl poți scoate înapoi din zona de staging.

```bash
git restore --staged todo.txt
```

Fișierul iese din zona de staging, și atât. Schimbările lui rămân în folderul tău,
exact cum erau: nu se pierde nimic. Un fișier nou redevine neurmărit (untracked).

```places
{
  "steps": [
    {
      "caption": "git add . a pus ambele fișiere în staging.",
      "folder": [],
      "staged": [
        "index.html",
        "notes.txt"
      ],
      "history": [
        "Add a footer"
      ]
    },
    {
      "caption": "notes.txt iese din zona de staging și e din nou doar în folder. index.html rămâne în staging.",
      "command": "git restore --staged notes.txt",
      "folder": [
        "notes.txt"
      ],
      "staged": [
        "index.html"
      ],
      "history": [
        "Add a footer"
      ]
    }
  ]
}
```

Deci există două feluri de restore. Diferența e ce schimbă:

| Comandă                       | Ce schimbă                                    |
| ----------------------------- | --------------------------------------------- |
| `git restore <file>`          | fișierul din folder, înapoi la ultimul commit |
| `git restore --staged <file>` | doar zona de staging, fișierul rămâne cum e   |

Nu trebuie să le înveți pe de rost: `git status` le arată pe amândouă în sfaturile lui.
Unii folosesc `git reset <file>` pentru a doua. Face același lucru.

---

## Misiune: Notițele tale rămân ale tale

Scoate `notes.txt` din zona de staging. Trebuie să rămână în folder, iar schimbarea
din `index.html` trebuie să rămână în staging.

**Rezultat așteptat**

Doar `index.html` e la "Changes to be committed", iar `notes.txt` a revenit la
"Untracked files".
