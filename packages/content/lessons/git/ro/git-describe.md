```message
Lukas: Serverul de test zice că rulează commit-ul df57833. Ce versiune e asta, în cuvinte pe care le înțeleg oamenii?
Lukas: Și dacă tot ești acolo: cum s-ar numi chiar acum build-ul tău, cu schimbarea din index.html fără commit?
```

Un id ca `d78c50d` nu le spune oamenilor nimic despre unde stă un commit. E înainte de
versiunea 0.1? Mult după? **git describe** îi dă unui commit un nume pe care oamenii îl
pot citi, făcut din cel mai nou tag adnotat din spatele lui:

Încearcă în locul de joacă. În repo-ul lui de exerciții, tag-ul adnotat `v0.1` stă pe
`Add the scores`, cu două commit-uri înaintea celui mai nou:

```playground
tagged
```

```bash
git describe
```

```text
v0.1-2-gd78c50d
```

Citește-l în trei părți: tag-ul `v0.1`, apoi `2` commit-uri deasupra lui, apoi
commit-ul însuși, `g` (de la „git”) și id-ul lui scurt. Deci: „la două commit-uri după
versiunea 0.1”. Pe un commit care are un tag, e doar numele tag-ului: `git describe HEAD~2` spune `v0.1`.

Primește un commit, ca majoritatea comenzilor: `git describe HEAD~2`, sau un id.
`--dirty` adaugă `-dirty` când folderul tău are schimbări care nu sunt în commit (în locul de joacă, `scores.txt` are una), ca un
build făcut din ele să nu treacă drept commit-ul adevărat:

```bash
git describe --dirty
```

```text
v0.1-2-gd78c50d-dirty
```

Build-urile și rapoartele de erori folosesc des asta ca nume de versiune. Contează doar
tag-urile adnotate; `--tags` le ia și pe cele simple.

---

## Misiune: Numește build-urile

Spune-i lui Lukas ce versiune e commit-ul `df57833`, în cuvinte pe care le înțeleg oamenii. Apoi dă numele build-ului tău de acum, marcat că are schimbări fără commit.

**Rezultat așteptat**

Git a afișat ambele nume: cel pentru `df57833` și pe al build-ului tău, cu semnul pentru schimbări fără commit.
