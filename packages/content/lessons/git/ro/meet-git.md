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
clasament. Gândește-te la o săptămână obișnuită. Luni, Camille schimbă culorile
site-ului. Marți, Oliver repară clasamentul, într-un fișier pe care l-a atins și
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
oricare dintre ele. Uite cum a început istoricul echipei. Fiecare punct e un commit, iar
cel mai nou e mereu sus:

```repo
{
  "steps": [
    {
      "caption": "Maya face primul commit. Istoricul are un singur punct.",
      "commits": [
        {
          "id": "9a58065",
          "parents": [],
          "subject": "Add file1"
        }
      ],
      "branches": {
        "main": "9a58065"
      },
      "head": "main"
    },
    {
      "caption": "Camille adaugă file2. Commit-ul ei vine deasupra celui făcut de Maya, iar linia le leagă.",
      "commits": [
        {
          "id": "6c045cc",
          "parents": [
            "9a58065"
          ],
          "subject": "Add file2"
        },
        {
          "id": "9a58065",
          "parents": [],
          "subject": "Add file1"
        }
      ],
      "branches": {
        "main": "6c045cc"
      },
      "head": "main"
    },
    {
      "caption": "Oliver adaugă file3. Istoricul crește cu câte un punct la fiecare commit.",
      "commits": [
        {
          "id": "e1d8dbf",
          "parents": [
            "6c045cc"
          ],
          "subject": "Add file3"
        },
        {
          "id": "6c045cc",
          "parents": [
            "9a58065"
          ],
          "subject": "Add file2"
        },
        {
          "id": "9a58065",
          "parents": [],
          "subject": "Add file1"
        }
      ],
      "branches": {
        "main": "e1d8dbf"
      },
      "head": "main"
    }
  ]
}
```

Două nume urcă odată cu fiecare commit nou. `main` e numele acestei linii de istoric, cea
pe care lucrează echipa. `HEAD` înseamnă „ești aici”. O să ai nevoie de amândouă mai
târziu în curs.

Desene ca acesta vezi în primele lecții, până când commit-urile și branch-urile ți se par
ușoare. În munca de zi cu zi nu ți le desenează nimeni: îl întrebi pe Git în terminal, și
așa faci și aici.

Folderul de care are grijă Git se numește **repository**, pe scurt „repo”. Terminalul
de pe pagina asta e deja deschis în repo-ul echipei, `cyberstars`.

### Fișierele din repository

Pe pagina asta ai doar terminalul, ca programatorii la muncă. Ca să vezi ce fișiere
sunt în repository, scrie `ls`:

```text
file1
file2
file3
```

Au nume simple intenționat, ca să urmărești ușor ce face Git cu fiecare. Ca să vezi ce
e într-un fișier, folosește `cat`: `cat file1` afișează singurul lui rând.

### Cum citești istoricul

Ca să vezi istoricul unui repository, i-l ceri lui Git. Scrii:

```bash
git log
```

Fiecare comandă Git arată așa: întâi cuvântul `git`, apoi numele comenzii. Git îți
răspunde cu lista de commit-uri, cel mai nou primul.

Înainte s-o încerci pe repo-ul echipei, încearc-o pe unul mic. Maya ți-a făcut un repo
de exerciții, `practice`, cu trei commit-uri și trei fișiere: `note1`, `note2` și
`note3`. Ce faci acolo nu contează pentru misiune,
iar terminalul din dreapta rămâne cum e. Pornește locul de joacă și scrie `git log`:

```playground
practice-log
```

Primul commit din listă e acesta:

```text
commit 14c016bb2e58e489d7fbe0e848286d5b58b4a3ae
Author: Diego Herrera <diego@example.com>
Date:   Wed Feb 4 16:30:00 2026 +0000

    Add note3
```

Hai să-l citim rând cu rând:

- `commit 14c016bb2e58...` e id-ul commit-ului, scris întreg;
- `Author` e persoana care l-a făcut, cu emailul ei;
- `Date` e momentul în care l-a făcut. `+0000` de la final e fusul orar;
- rândul care începe mai la dreapta e **mesajul**. Diego a adăugat `note3`.

### Id-ul commit-ului

Id-ul arată ca un amestec la întâmplare de litere și cifre, dar nu e la întâmplare. Git
îl **calculează** din tot ce e în commit: fișierele, autorul, data, mesajul și
commit-ul de dinainte. Schimbă o singură literă în oricare dintre ele și obții un id
complet diferit. Programatorii numesc un cod făcut așa **hash**. Funcționează ca o
amprentă: aparține unui singur commit.

De aceea echipa folosește id-urile ca să vorbească despre un commit anume: „Te uiți la
bc206ea?”

Id-ul întreg are 40 de caractere și folosește doar cifrele de la `0` la `9` și literele
de la `a` la `f`. Felul ăsta de a scrie numere, cu 16 simboluri în loc de 10, se
numește **hexazecimal**, pe scurt „hex”. Nu-ți face griji, nu calculezi niciodată nimic
tu: Git face asta pentru tine.

Nimeni nu vrea să scrie 40 de caractere, așa că de obicei folosim doar primele șapte,
**id-ul scurt**. Aproape mereu îi ajung lui Git ca să știe la ce commit te referi. În
locul de joacă, `git log` a scris `14c016bb2e58...` întreg. Id-ul lui scurt e `14c016b`.

---

## Misiune: Cunoaște echipa

Înainte să schimbi ceva, cunoaște proiectul. Afișează tot istoricul din `cyberstars`
și află cine a adăugat `file1` și cine a adăugat `file3`.

**Rezultat așteptat**

Vezi șase commit-uri, de la primul, jos, până la cel mai nou, sus, fiecare cu autorul
lui.
