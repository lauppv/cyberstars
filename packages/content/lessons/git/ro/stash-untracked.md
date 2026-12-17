```message
Maya: README-ul scrie iar "Lern to code"! Ultimul meu commit a adus greșeala înapoi, înainte de el era bine. Te rog repar-o chiar acum, într-un commit separat, "Fix a typo in the README".
You: Sunt la jumătatea paginii de căutare, și cu culorile aurii din style.css...
Maya: Pune-le pe toate deoparte. Și search.html cel nou, altfel o să stea în drum.
```

Un simplu `git stash` ia doar schimbările din fișierele **urmărite**, cele pe care Git
le cunoaște deja. Un fișier nou, pe care Git nu-l urmărește încă, rămâne în folder.
Acolo îți stă în cale și ar putea intra din greșeală în următorul commit.

`-u` („untracked”, neurmărit) pune deoparte și fișierele noi:

```bash
git stash -u
```

Încearcă în locul de joacă. În repo-ul lui de exerciții, `colours.css` are o culoare
nouă, iar `contact.html` e un fișier nou. Un `git stash` simplu lasă fișierul nou în
urmă: `git stash`, apoi `git status --short`, arată încă `?? contact.html`. Adu culoarea
înapoi cu `git stash pop`, apoi încearcă `git stash -u`:

```playground
new-file
```

```text
Saved working directory and index state WIP on main: 017afad Add a lesson about loops
```

Acum folderul e curat cu adevărat, exact ca în ultimul commit: `git status` spune
"nothing to commit, working tree clean". Iar `git stash pop` aduce
totul înapoi, inclusiv fișierele noi, tot neurmărite.

| Comandă        | Pune deoparte                          |
| -------------- | -------------------------------------- |
| `git stash`    | schimbările din fișierele urmărite     |
| `git stash -u` | pe acelea, plus fișierele noi          |
| `git stash -a` | pe acelea, plus chiar și cele ignorate |

Îi poți da și un nume, cum ai învățat: `git stash -u -m "contact page"`.

---

## Misiune: Un folder curat pentru reparație

Repară README-ul într-un commit care nu are nimic altceva, apoi adu-ți înapoi toată munca. `README.md` are mai multe rânduri, deci `echo` nu ajunge: era bine chiar înainte de ultimul commit al Mayei.

**Rezultat așteptat**

Cel mai nou commit repară doar README-ul; `search.html` și culorile tale din `style.css` sunt înapoi, fără commit, iar grămada de stash-uri e goală.
