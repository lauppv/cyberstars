```message
Maya: Noua culoare a titlului pusă de Diego e aceeași cu fundalul, nimeni nu poate citi titlul! Commit-ul e deja pe server și îl are toată lumea. Te rog anulează-l, dar nu te atinge de istoric.
```

Unele commit-uri sunt deja împărțite cu ceilalți: echipa le are, iar peste ele stă
altă muncă. Dacă ai șterge un astfel de commit, istoricul tuturor ar fi diferit de al
tău. Pentru ele, Git are **git revert**.

`git revert` face un commit **nou**, care face opusul celui pe care îl numești: ce a
adăugat e scos, ce a scos revine.

```bash
git revert 4f1c2d9
```

Commit-ul vechi rămâne în istoric, iar cel nou îl anulează. Toată lumea vede ce s-a
întâmplat și de ce. Nu se rescrie nimic.

Git scrie mesajul pentru tine: `Revert "..."` cu mesajul vechi. Ți-ar deschide un
editor ca să-l poți schimba, așa că în terminalul ăsta adaugă `--no-edit`, ca să
păstrezi mesajul lui Git așa cum e.

```guess
{
  "command": "git revert --no-edit HEAD~1",
  "answer": 1,
  "why": "Un revert nu scoate niciodată un commit. Adaugă unul nou deasupra, care anulează schimbarea, așa că istoricul doar crește.",
  "choices": [
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c0"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add a footer"
        }
      ],
      "branches": {
        "main": "c2"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Revert \"Change the title colour\""
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change the title colour"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add a footer"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Revert \"Change the title colour\""
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change the title colour"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add a footer"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "main"
    }
  ]
}
```

`HEAD~1` merge aici pentru că commit-ul lui Diego e penultimul. Merge și orice id.

---

## Misiune: Anulezi culoarea

Anulează commit-ul lui Diego cu un commit nou. Toate commit-urile care sunt deja în
istoric trebuie să rămână unde sunt.

**Rezultat așteptat**

Cel mai nou commit e `Revert "Change the title colour"`, iar cel dinaintea lui e tot
al Sofiei.
