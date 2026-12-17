Înainte să schimbi sau să ștergi ceva pe o mașină, te asiguri unde te afli. O comandă
rulată în folderul greșit face lucrul corect cu fișierele greșite.

Linux își ține toate fișierele într-un singur copac de foldere. Copacul începe de la
**rădăcină**, scrisă ca un singur `/`. Fiecare folder are o **cale** completă de la
rădăcină până la el, cu un `/` între foldere:

```text
/home/student
```

Calea se citește așa: în rădăcină există un folder `home`, iar în el un folder
`student`. `/home/student` este **folderul tău acasă** (home), unde stau fișierele tale.
Terminalul îl scrie și ca `~`.

În orice moment, terminalul stă într-un folder, **folderul de lucru**. Comenzile caută
fișierele acolo, dacă nu le spui altceva. **pwd** (print working directory) afișează
calea lui completă:

Încearcă în terminalul de exercițiu de mai jos:

```playground
where
```

```bash
pwd
```

```text
/home/student/projects/blog
```

Terminalul ăsta de exercițiu stă în `blog`, din `projects`, din folderul tău acasă. Acum
scrie `cd` și apasă Enter, apoi iar `pwd`: afișează `/home/student`, folderul tău acasă.
Vei învăța `cd` peste câteva lecții.

`pwd` nu primește argumente și nu schimbă nimic, așa că îl poți scrie oricând nu ești
sigur unde te afli.

---

## Misiune: Unde ai aterizat?

Contul stagiarului nu s-a deschis în folderul lui acasă. S-a deschis undeva printre
folderele Halvenor, și nu știi unde.

Înainte să atingi ceva, află exact unde te afli.

**Rezultat așteptat**

Calea completă a folderului în care te afli e pe ecran. Începe cu `/`.
