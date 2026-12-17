```message
Maya: Cineva a scris file2 cu cerneală invizibilă, nimeni nu-l poate citi! Toată lumea are deja commit-urile alea, așa că te rog nu scoate niciun commit din istoric.
```

Unele commit-uri sunt deja împărțite cu ceilalți: toată echipa le are, iar peste ele
stă altă muncă. Dacă ai șterge un astfel de commit din istoricul tău, al tău n-ar mai
semăna cu al celorlalți. Pentru ele, Git are **git revert**.

`git revert` face un commit **nou** care face opusul celui pe care îl numești: ce a
adăugat e șters, iar ce a șters revine. Ca atunci când scrii „Corectare: ...” într-un
jurnal, în loc să rupi pagina.

```bash
git revert 7093d0b
```

Commit-ul vechi rămâne în istoric, iar cel nou îl anulează. Toată lumea poate vedea ce
s-a întâmplat și de ce. Nu se rescrie nimic.

Git scrie singur mesajul commit-ului nou: `Revert "..."`, cu mesajul vechi între
ghilimele. De obicei ar deschide un editor de text ca să-l poți schimba. Terminalul ăsta
n-are editor, așa că adaugă `--no-edit`, care înseamnă „păstrează mesajul lui Git așa
cum e”.

Încearcă în locul de joacă. În repo-ul lui de exerciții, `7093d0b Fix note3`
a adăugat `on Monday` în `note3`. Anulează-l cu `git revert --no-edit 7093d0b`, apoi uită-te:

```playground
history
```

`git log --oneline -3` începe acum cu `Revert "Fix note3"`, un commit nou
deasupra, iar `cat note3` arată din nou `water the plants`. `7093d0b` e tot în istoric,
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
          "subject": "Add note4"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add note2"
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
          "subject": "Revert \"Change note2 to pink\""
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add note4"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change note2 to pink"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add note2"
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
          "subject": "Revert \"Change note2 to pink\""
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change note2 to pink"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add note2"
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

## Misiune: Din nou lizibil

Fă ca `file2` să arate cum era înainte de cerneala invizibilă. Lasă toate commit-urile
în istoric și adaugă deasupra.

**Rezultat așteptat**

`file2` se poate citi din nou, toate commit-urile vechi sunt încă în istoric, iar
`git status` spune "nothing to commit, working tree clean".
