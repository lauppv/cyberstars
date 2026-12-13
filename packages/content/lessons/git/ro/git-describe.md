```message
Lukas: Serverul de test zice că rulează commit-ul df57833. Ce versiune e asta, în cuvinte pe care le înțeleg oamenii?
Lukas: Și dacă tot ești acolo: cum s-ar numi chiar acum build-ul tău, cu schimbarea din index.html fără commit?
```

Un id ca `df57833` nu le spune oamenilor nimic despre unde stă un commit. E înainte de
versiunea 2.0? Mult după? **git describe** îi dă unui commit un nume pe care oamenii îl
pot citi, făcut din cel mai nou tag adnotat din spatele lui:

```bash
git describe
```

```text
v2.0-7-g058e2f8
```

Citește-l în trei părți: tag-ul `v2.0`, apoi `7` commit-uri deasupra lui, apoi
commit-ul însuși, `g` (de la „git”) și id-ul lui scurt. Deci: „la șapte commit-uri după
versiunea 2.0”. Pe un commit care are un tag, e doar numele tag-ului: `v2.0`.

Primește un commit, ca majoritatea comenzilor: `git describe HEAD~2`, sau un id.
`--dirty` adaugă `-dirty` când folderul tău are schimbări care nu sunt în commit, ca un
build făcut din ele să nu treacă drept commit-ul adevărat:

```bash
git describe --dirty
```

```text
v2.0-7-g058e2f8-dirty
```

Build-urile și rapoartele de erori folosesc des asta ca nume de versiune. Contează doar
tag-urile adnotate; `--tags` le ia și pe cele simple.

---

## Misiune: Dai nume build-urilor

Folosește `git describe` ca să-i spui lui Lukas ce versiune e commit-ul `df57833`, apoi
numele build-ului tău de acum, marcat că are schimbări fără commit.

**Rezultat așteptat**

Git a afișat `v2.0-4-gdf57833` și `v2.0-7-g058e2f8-dirty`.
