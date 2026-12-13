```message
Maya: README-ul scrie iar "Lern to code"! Te rog repară-l chiar acum, într-un commit separat, "Fix a typo in the README".
You: Sunt la jumătatea paginii de căutare, iar culorile aurii din style.css...
Maya: Pune totul în stash. Și search.html cel nou, altfel o să-ți stea în cale.
```

`git stash` simplu ia schimbările din fișierele **urmărite**. Un fișier nou, pe care
Git încă nu-l urmărește, rămâne în folder: îți stă în cale și ar putea să se strecoare
în următorul commit.

`-u` (de la „untracked”, neurmărit) pune în stash și fișierele noi:

```bash
git stash -u
```

Acum folderul e cu adevărat curat, ca în ultimul commit, iar `git stash pop` aduce
înapoi tot, inclusiv fișierele noi, care rămân neurmărite.

| Comandă        | Pune în stash                             |
| -------------- | ----------------------------------------- |
| `git stash`    | schimbările din fișierele urmărite        |
| `git stash -u` | pe acestea și fișierele noi               |
| `git stash -a` | pe acestea și chiar și fișierele ignorate |

`git stash -u -m "search page"` îi dă și un nume, cum ai învățat.

---

## Misiune: Un folder curat pentru fix

Pune deoparte toată munca ta, inclusiv `search.html` cel nou, ca în următorul commit să
intre doar fix-ul. Schimbă `Lern` în `Learn` în `README.md` și fă commit doar cu asta,
cu mesajul `Fix a typo in the README`. Apoi adu-ți înapoi toată munca.

**Rezultat așteptat**

Cel mai nou commit repară doar README-ul; `search.html` și culorile tale din
`style.css` sunt înapoi, fără commit, iar grămada de stash-uri e goală.
