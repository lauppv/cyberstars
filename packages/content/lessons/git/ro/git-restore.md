```message
Camille: Hopa. Am încercat un fundal roz în style.css și acum tot site-ul e roz. Poți pune fișierul înapoi cum era? Lasă linkul tău din index.html, ăla e bun.
```

Toată lumea strică lucruri, chiar și cei mai buni programatori. Vestea bună: cu Git,
aproape orice greșeală se poate repara. Toată partea asta a cursului e despre cum anulezi
ce ai făcut.

Să începem cu cazul cel mai simplu. Ai schimbat un fișier, nu l-ai pus în staging, iar
acum îl vrei înapoi cum era în ultimul commit. **git restore** face asta:

```bash
git restore colours.css
```

Fișierul revine la versiunea din ultimul commit, ca și cum nu l-ai fi atins. Celelalte
fișiere rămân cum sunt.

Încearcă în locul de joacă. În repo-ul lui de exerciții cineva a încercat roz în
`colours.css` și a schimbat un rând din `home.html`. `git status --short` le arată pe
amândouă, cu un `M` de la „modified” (modificat). Restaurează doar `colours.css`, apoi
întreabă din nou:

```playground
pink
```

```text
 M home.html
```

`colours.css` are din nou titlul orange, iar schimbarea din `home.html` e tot acolo.

Atenție: schimbările pe care le arunci n-au fost niciodată salvate într-un commit, așa
că Git nu le poate aduce înapoi. E ca atunci când închizi un document fără să-l
salvezi. Dacă nu ești sigur ce ai pierde, rulează întâi `git diff` și uită-te.

### Mai multe fișiere

`git restore` primește mai multe nume, și `.` pentru fiecare fișier din folder:

```bash
git restore colours.css home.html
git restore .
```

`git restore .` e o mătură mare: mătură orice schimbare. Aici ți-ar lua și link-ul bun
din `index.html`, așa că numește fișierul.

În ghidurile mai vechi vei vedea și `git checkout -- colours.css`. Face același lucru, dar
`git restore` e comanda făcută pentru asta, așa că e mai ușor de ținut minte.

---

## Misiune: Fără roz

Pune `style.css` înapoi cum era în ultimul commit. Linkul tău din `index.html` trebuie
să rămână.

**Rezultat așteptat**

`git status` arată doar `index.html` ca fișier schimbat.
