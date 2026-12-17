```message
Oliver: Gata, acum poți lua commit-urile noastre noi. Adu-le în main-ul tău, ca următoarea treabă s-o începi de la cea mai nouă versiune. Branch-ul tău about-page poate să aștepte, lasă-l cum e.
```

**git pull** face două lucruri la rând: un `git fetch`, apoi un merge al branch-ului de
pe server în al tău. Pentru `main`, e la fel ca și cum ai scrie:

```bash
git fetch
git merge origin/main
```

iar `git pull` singur le face pe amândouă.

Când nu ai commit-uri ale tale pe care serverul să nu le aibă, merge-ul e un
fast-forward: `main`-ul tău urcă pur și simplu la `origin/main`, iar acum ai exact ce are
serverul.

Încearcă în locul de joacă. Pe serverul lui de exerciții, Oliver și Sofia au făcut push
la câte un commit de când a fost clonată copia. Rulează `git pull`: întâi vin rândurile
fetch-ului, apoi ale merge-ului:

```playground
behind
```

```text
From /home/student/server/practice
   017afad..b142eef  main       -> origin/main
Updating 017afad..b142eef
Fast-forward
 colours.css      | 2 +-
 lessons/lists.md | 3 +++
 2 files changed, 4 insertions(+), 1 deletion(-)
 create mode 100644 lessons/lists.md
```

Înainte de pull, `main`-ul tău era pe `017afad`, cu două commit-uri în urmă. Acum e pe
același commit ca `origin/main`:

```bash
git log --oneline --decorate -3
```

```text
b142eef (HEAD -> main, origin/main, origin/HEAD) Fix the heading colour
5e6f661 Add a lesson about lists
017afad Add a lesson about loops
```

Un obicei bun: dă pull înainte să începi să lucrezi, și dă pull înainte să faci push. Cu
cât copia ta se depărtează mai puțin de server, cu atât ai mai puține surprize.

---

## Misiune: La zi

Adu commit-urile noi de pe server în `main`-ul tău. Branch-ul tău `about-page` rămâne cum e.

**Rezultat așteptat**

`main`-ul tău e pe același commit ca cel de pe server, fără commit de merge, iar `about-page` nu s-a mișcat.
