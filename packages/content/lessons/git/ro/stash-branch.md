```message
Diego: Îți amintești meniul pus deoparte săptămâna trecută? main s-a mutat între timp, am făcut titlul mai mare: dacă îl scoți acum pe main, o să se ciocnească. Pune-l pe un branch doar al lui, menu, care pornește de unde erai când l-ai pus deoparte, și fă commit acolo. Celălalt stash al tău poate să rămână unde e.
```

Un stash ține minte commit-ul pe care a fost făcut. Dacă de atunci branch-ul a mers mult
înainte, `git stash pop` se poate lovi de commit-urile noi și îți poate da un conflict.
**git stash branch** evită asta. Face un branch nou care pornește chiar din commit-ul
stash-ului, trece pe el și dă pop stash-ului acolo, unde se potrivește sigur:

```bash
git stash branch search
```

Încearcă în locul de joacă. În repo-ul lui de exerciții, un stash a schimbat titlul
paginii principale, iar Diego a făcut între timp același titlu mai apăsat pe `main`.
`git stash pop` se oprește acolo la un conflict în `home.html` (și păstrează stash-ul).
`git stash branch search` răspunde în schimb:

```playground
old-stash
```

```text
Switched to a new branch 'search'
On branch search
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   home.html

no changes added to commit (use "git add" and/or "git commit -a")
```

Ultimul rând, `Dropped refs/stash@{0}` și un id, spune că stash-ul a ieșit din teanc.

De unde pornește branch-ul nou? Uită-te la istoric:

```bash
git log --oneline --graph --all --decorate -3
```

```text
* e0bd35e (main) Make the title louder
* d118989 (HEAD -> search) Say hello on the home page
* bea0828 Add the scores
```

`search` e pe `Say hello on the home page`, commit-ul pe care a fost făcut stash-ul.
`main` e cu un commit mai sus, cu titlul mai apăsat al lui Diego. Schimbările tale sunt
în folder, încă fără commit.

Apoi pune schimbările în commit acolo, ca orice muncă pe un branch. Mai târziu branch-ul
e unit sau mutat cu rebase ca oricare altul, iar dacă apare un conflict, îl rezolvi
atunci, liniștit.

Cu mai multe stash-uri, numește-l pe cel pe care îl vrei: `git stash branch search stash@{1}`.

---

## Misiune: Meniul primește un branch

Transformă meniul pus deoparte într-un commit pe un branch nou `menu`, care pornește de unde erai când l-ai pus deoparte. Celălalt stash rămâne pe grămadă.

**Rezultat așteptat**

Un branch `menu`, care pornește de la `Add a footer`, cu un commit nou ce are meniul; `main` e neschimbat și a rămas doar celălalt stash.
