```message
Camille: Hopa. Am făcut din greșeală file2 tot roz. Poți să-l pui înapoi cum era? Lasă linkul tău din file1, ăla e bun.
```

Toată lumea strică lucruri, chiar și cei mai buni programatori. Vestea bună: cu Git,
aproape orice greșeală se poate repara. Toată partea asta a cursului e despre cum anulezi
ce ai făcut.

Să începem cu cazul cel mai simplu. Ai schimbat un fișier, nu l-ai pus în staging, iar
acum îl vrei înapoi cum era în ultimul commit. **git restore** face asta:

```bash
git restore note1
```

Fișierul revine la versiunea din ultimul commit, ca și cum nu l-ai fi atins. Celelalte
fișiere rămân cum sunt.

Încearcă în locul de joacă. În repo-ul lui de exerciții cineva a scris vopsea roz în
`note1` și a schimbat rândul din `note2`. `git status --short` le arată pe amândouă, cu
un `M` de la „modified” (modificat). Restaurează doar `note1`, apoi
întreabă din nou:

```playground
pink
```

```text
 M note2
```

`note1` are din nou `buy milk and bread`, iar schimbarea din `note2` e tot acolo.

Atenție: schimbările pe care le arunci n-au fost niciodată salvate într-un commit, așa
că Git nu le poate aduce înapoi. E ca atunci când închizi un document fără să-l
salvezi. Dacă nu ești sigur ce ai pierde, rulează întâi `git diff` și uită-te.

### Mai multe fișiere

`git restore` primește mai multe nume, și `.` pentru fiecare fișier din folder:

```bash
git restore note1 note2
git restore .
```

`git restore .` e o mătură mare: mătură orice schimbare. Aici ți-ar lua și link-ul bun
din `file1`, așa că numește fișierul.

În ghidurile mai vechi vei vedea și `git checkout -- note1`. Face același lucru, dar
`git restore` e comanda făcută pentru asta, așa că e mai ușor de ținut minte.

---

## Misiune: Fără roz

Pune `file2` înapoi cum era în ultimul commit. Linkul tău din `file1` trebuie
să rămână.

**Rezultat așteptat**

`git status` arată doar `file1` ca fișier schimbat.
