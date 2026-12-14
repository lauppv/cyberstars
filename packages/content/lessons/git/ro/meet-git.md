Bine ai venit în echipă! În cursul ăsta joci un rol: ești cel mai nou programator
dintr-o echipă mică ce construiește CyberStars, site-ul pe care oamenii învață să
programeze. Echipa, repo-ul ei și istoricul sunt inventate pentru exercițiu. Nimic din
ce faci aici nu schimbă site-ul adevărat, așa că poți încerca orice fără teamă. Restul
e adevărat: comenzile sunt cele pe care echipele reale le scriu în fiecare zi, iar
terminalul din dreapta rulează Git de-adevăratelea.

Fă cunoștință cu cei șase colegi ai tăi:

```team

```

```message
Maya: Salut și bine ai venit! Înainte să schimbi ceva, aruncă o privire prin istoricul proiectului. Îți spune cine ce a construit.
```

### De ce are echipa nevoie de Git?

Șase oameni lucrează la CyberStars în același timp: la pagini, la culori, la lecții, la
clasament. Gândește-te la o săptămână obișnuită. Luni, Camille schimbă culorile din
`style.css`. Marți, Oliver repară clasamentul, într-un fișier pe care l-a atins și
Camille. Miercuri, cineva șterge din greșeală o lecție, iar joi titlul paginii
principale e altul și nimeni nu-și mai amintește ce scria înainte.

Cine ce a schimbat, și de ce? Cum recuperează echipa lecția pierdută? Și cum schimbă
doi oameni același fișier fără să-și strice unul altuia munca? Fără ajutor, ar întreba
pe chat și ar spera că cineva a păstrat o copie.

Așa că echipa folosește un program care ține minte pentru ea fiecare versiune a
proiectului. Programul acesta e **Git**.

### Commit-urile: poze ale proiectului

Când termini o bucată de muncă, îi spui lui Git: „salvează asta”. Git face atunci o poză
cu toate fișierele proiectului, exact cum sunt în acel moment. Poza asta se numește
**commit**.

Un commit e ca o pagină de jurnal. Ține minte:

- cum arăta fiecare fișier;
- cine l-a făcut;
- când;
- un mesaj scurt care spune ce s-a schimbat.

Commit după commit, pozele formează **istoricul** proiectului, și te poți întoarce la
oricare dintre ele.

Folderul de care are grijă Git se numește **repository**, pe scurt „repo”. Terminalul
de pe pagina asta e deja deschis în repo-ul echipei, `cyberstars`.

### Panoul de deasupra terminalului

Deasupra terminalului, în dreapta sus a paginii, e panoul **Repository**. Îți desenează
istoricul echipei și se schimbă după fiecare comandă pe care o rulezi. Iată-l, exact cum
arată acum, cu fiecare parte încercuită:

```panel
{
  "commits": [
    { "id": "5314f7f", "parents": ["962bf63"], "subject": "Add a footer" },
    { "id": "962bf63", "parents": ["98e6287"], "subject": "Make the title bigger" },
    { "id": "98e6287", "parents": ["12e3964"], "subject": "Add the first Python lesson" },
    { "id": "12e3964", "parents": ["e359ce6"], "subject": "Add the leaderboard" },
    { "id": "e359ce6", "parents": ["33eed72"], "subject": "Add the page style" },
    { "id": "33eed72", "parents": [], "subject": "Start the CyberStars site" }
  ],
  "branches": { "main": "5314f7f" },
  "head": "main",
  "marks": [
    { "part": "title", "text": "Numele panoului. Apasă pe el ca să strângi panoul când ai nevoie de mai mult loc pentru terminal, și apasă din nou ca să-l deschizi." },
    { "part": "graph", "text": "Istoricul, desenat ca un graf. Fiecare punct e un commit: cel mai nou sus, cel mai vechi jos. Linia arată care commit a venit după care." },
    { "part": "id", "text": "**Id-ul** commit-ului, numele lui: șapte litere și cifre, de exemplu `5314f7f`. Ne uităm la el imediat." },
    { "part": "message", "text": "Mesajul commit-ului: ce a făcut commit-ul. Diego a adăugat un subsol (footer)." },
    { "part": "head", "text": "`HEAD →` arată unde ești **tu** acum: pe cel mai nou commit al lui `main`." },
    { "part": "branch", "text": "`main` e numele liniei de istoric pe care lucrează echipa. Stă mereu pe cel mai nou commit al acelei linii. Mai târziu o să-ți faci propriile linii." },
    { "part": "changed", "text": "**Modificate** și **În staging** arată munca ce nu e încă într-un commit. Azi amândouă spun Nimic, pentru că nimeni n-a schimbat vreun fișier de la ultimul commit. Le umpli în lecțiile următoare." },
    { "part": "stashes", "text": "**Stash-uri** numără munca pe care o pui deoparte pentru mai târziu. Rămâne 0 multă vreme: afli despre el spre finalul cursului." }
  ]
}
```

Nu trebuie să ții minte toate astea acum. Întoarce-te la lecția asta oricând nu e clară
o parte din panou.

### Cum citești istoricul

Panoul arată o variantă scurtă a istoricului. Terminalul îl poate arăta pe tot. Ca să-l
ceri de la Git, scrii:

```bash
git log
```

Fiecare comandă Git arată așa: întâi cuvântul `git`, apoi numele comenzii. Git îți
răspunde cu lista de commit-uri, cel mai nou primul.

Înainte s-o încerci pe repo-ul echipei, încearc-o pe unul mic. Maya ți-a făcut un repo
de exerciții, `practice`, cu trei commit-uri. Ce faci acolo nu contează pentru misiune,
iar terminalul din dreapta rămâne cum e. Pornește locul de joacă și scrie `git log`:

```playground
practice-log
```

Primul commit din listă e acesta:

```text
commit bea0828d63e9cb6dc121e7bbd1ac274d67250ddf
Author: Diego Herrera <diego@example.com>
Date:   Wed Feb 4 16:30:00 2026 +0000

    Add the scores
```

Hai să-l citim rând cu rând:

- `commit bea0828d63e9...` e id-ul commit-ului, scris întreg;
- `Author` e persoana care l-a făcut, cu emailul ei;
- `Date` e momentul în care l-a făcut. `+0000` de la final e fusul orar;
- rândul care începe mai la dreapta e **mesajul**. Diego a adăugat scorurile.

### Id-ul commit-ului

Id-ul arată ca un amestec la întâmplare de litere și cifre, dar nu e la întâmplare. Git
îl **calculează** din tot ce e în commit: fișierele, autorul, data, mesajul și
commit-ul de dinainte. Schimbă o singură literă în oricare dintre ele și obții un id
complet diferit. Programatorii numesc un cod făcut așa **hash**. Funcționează ca o
amprentă: aparține unui singur commit.

De aceea echipa folosește id-urile ca să vorbească despre un commit anume: „Te uiți la
5314f7f?”

Id-ul întreg are 40 de caractere și folosește doar cifrele de la `0` la `9` și literele
de la `a` la `f`. Felul ăsta de a scrie numere, cu 16 simboluri în loc de 10, se
numește **hexazecimal**, pe scurt „hex”. Nu-ți face griji, nu calculezi niciodată nimic
tu: Git face asta pentru tine.

Nimeni nu vrea să scrie 40 de caractere, așa că de obicei folosim doar primele șapte,
**id-ul scurt**. Aproape mereu îi ajung lui Git ca să știe la ce commit te referi. În
locul de joacă, `git log` a scris `bea0828d63e9...` întreg, iar panoul locului de joacă
arată doar `bea0828`.

---

## Misiune: Cunoaște echipa

Înainte să schimbi ceva, cunoaște proiectul. Afișează tot istoricul din `cyberstars`
și află cine a pornit site-ul și cine a adăugat clasamentul (leaderboard).

**Rezultat așteptat**

Vezi șase commit-uri, de la primul, jos, până la cel mai nou, sus, fiecare cu autorul
lui.
