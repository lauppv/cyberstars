```message
Maya: Ai pus trei fișiere în staging. Unul e cu notițele tale personale, nu? N-au ce căuta în proiect. Fă commit cu restul și păstrează notițele pe calculatorul tău.
```

`git add .` e rapid, și uneori pune în cutie un fișier pe care nu-l voiai acolo. Nicio
problemă: înainte de commit, îl poți scoate înapoi din zona de staging.

```bash
git restore --staged note4
```

Fișierul iese din zona de staging, și atât. Schimbările lui rămân în folderul tău,
exact cum erau: nu se pierde nimic. Un fișier nou redevine neurmărit (untracked).

Încearcă în locul de joacă. În repo-ul lui de exerciții, `git add .` a pus în staging o
schimbare din `note1` și un `note4` nou al cuiva. Scoate-l pe `note4`, apoi
rulează `git status`:

```playground
todo-staged
```

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   note1

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	note4
```

`note1` e tot în staging, iar `note4` e din nou la "Untracked files", cu textul
neschimbat.

```places
{
  "steps": [
    {
      "caption": "git add . a pus ambele fișiere în staging.",
      "folder": [],
      "staged": [
        "note1",
        "note4"
      ],
      "history": [
        "Change note2"
      ]
    },
    {
      "caption": "note4 iese din zona de staging și e din nou doar în folder. note1 rămâne în staging.",
      "command": "git restore --staged note4",
      "folder": [
        "note4"
      ],
      "staged": [
        "note1"
      ],
      "history": [
        "Change note2"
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

Fă commit cu ce ai pus în staging, cu un mesaj ales de tine, dar fără notițele tale personale. Notițele trebuie să rămână în folder.

**Rezultat așteptat**

Commit-ul tău nou are cele două fișiere ale proiectului; notițele sunt tot în folder, neurmărite (untracked).
