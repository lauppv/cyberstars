```message
Maya: Noua culoare a titlului pusă de Diego e aceeași cu fundalul, nimeni nu poate citi titlul! Commit-ul e deja pe server și îl are toată lumea. Te rog anulează-l, dar nu te atinge de istoric.
```

Unele commit-uri sunt deja împărțite cu ceilalți: toată echipa le are, iar peste ele
stă altă muncă. Dacă ai șterge un astfel de commit din istoricul tău, al tău n-ar mai
semăna cu al celorlalți. Pentru ele, Git are **git revert**.

`git revert` face un commit **nou** care face opusul celui pe care îl numești: ce a
adăugat e șters, iar ce a șters revine. Ca atunci când scrii „Corectare: ...” într-un
jurnal, în loc să rupi pagina.

```bash
git revert 670c6ab
```

Commit-ul vechi rămâne în istoric, iar cel nou îl anulează. Toată lumea poate vedea ce
s-a întâmplat și de ce. Nu se rescrie nimic.

Git scrie singur mesajul commit-ului nou: `Revert "..."`, cu mesajul vechi între
ghilimele. De obicei ar deschide un editor de text ca să-l poți schimba. Terminalul ăsta
n-are editor, așa că adaugă `--no-edit`, care înseamnă „păstrează mesajul lui Git așa
cum e”.

Încearcă în locul de joacă. În repo-ul lui de exerciții, `670c6ab Fix the heading colour`
a făcut titlul teal. Anulează-l cu `git revert --no-edit 670c6ab`, apoi uită-te:

```playground
history
```

`git log --oneline -3` începe acum cu `Revert "Fix the heading colour"`, un commit nou
deasupra, iar `cat colours.css` arată din nou titlul orange. `670c6ab` e tot în istoric,
câteva rânduri mai jos.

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

Poți numi commit-ul de anulat după id, sau numărând înapoi: dacă e cel de dinaintea
celui mai nou, ajunge `HEAD~1`.

---

## Misiune: Anulezi culoarea

Anulează commit-ul lui Diego cu un commit nou. Toate commit-urile care sunt deja în
istoric trebuie să rămână unde sunt.

**Rezultat așteptat**

Cel mai nou commit e `Revert "Change the title colour"`, iar cel dinaintea lui e tot
al Sofiei.
