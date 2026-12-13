Camille face un mic quiz zilnic pentru site. I-a pus fișierele într-un folder numit
`quiz`, dar Git încă nu are grijă de folderul ăsta. Te roagă pe tine să-l pregătești.

Un folder devine repo cu **git init**. Rulează comanda în folder:

```bash
cd quiz
git init
```

```text
Initialized empty Git repository in /home/student/quiz/.git/
```

Git a făcut un folder ascuns, `.git`, în `quiz`. Acolo ține Git tot istoricul
repo-ului: fiecare commit, fiecare branch, fiecare setare. Fișierele tale rămân unde
erau. Nu schimba niciodată `.git` de mână. Comenzile Git fac asta pentru tine.

"Empty" înseamnă că încă nu există niciun commit. `git init` nu îți salvează
fișierele. Doar începe să urmărească folderul. Primul commit îl faci peste câteva
lecții.

### Un repo pentru fiecare proiect

Rulează `git init` în folderul proiectului, nu într-un folder de deasupra lui. Rulat
în folderul tău de acasă, ar face un singur repo din tot ce e acolo, cu toate
proiectele amestecate. Dacă se întâmplă din greșeală, șterge folderul `.git` pe care
l-a făcut și nu se pierde nimic altceva.

`git init quiz` face același lucru ca `cd quiz` urmat de `git init`: primește folderul
ca argument.

---

## Misiune: Un repo pentru quiz

Transformă folderul `quiz` al Camillei într-un repo Git doar al lui. Fișierele ei
trebuie să rămână cum sunt.

**Rezultat așteptat**

`quiz` are propriul folder `.git`, lângă cele două fișiere ale Camillei.
