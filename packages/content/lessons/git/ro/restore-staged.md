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

Încearcă în locul de joacă. În repo-ul lui de exerciții, `git add .` a pus în staging o
culoare nouă din `colours.css` și un `todo.txt` al cuiva. Scoate-l pe `todo.txt`, apoi
rulează `git status`:

```playground
todo-staged
```

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   colours.css

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	todo.txt
```

`colours.css` e tot în staging, iar `todo.txt` e din nou la "Untracked files", cu textul
neschimbat.

```places
{
  "steps": [
    {
      "caption": "git add . a pus ambele fișiere în staging.",
      "folder": [],
      "staged": [
        "colours.css",
        "todo.txt"
      ],
      "history": [
        "Add a lesson about loops"
      ]
    },
    {
      "caption": "todo.txt iese din zona de staging și e din nou doar în folder. colours.css rămâne în staging.",
      "command": "git restore --staged todo.txt",
      "folder": [
        "todo.txt"
      ],
      "staged": [
        "colours.css"
      ],
      "history": [
        "Add a lesson about loops"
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
