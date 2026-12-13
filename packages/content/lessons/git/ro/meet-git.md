Bine ai venit în echipă. Ești cel mai nou programator de la CyberStars, site-ul pe
care oamenii învață să programeze. De azi lucrezi chiar la site, alături de șase
colegi.

```team

```

```message
Maya: Salut și bine ai venit! Înainte să schimbi ceva, aruncă o privire prin istoricul proiectului. Îți spune cine ce a construit.
```

### De ce avem nevoie de Git?

Imaginează-ți că scrii un proiect pentru școală cu cinci prieteni, toți în același
document. Un prieten șterge din greșeală o pagină. Altul schimbă titlul, și acum nimeni
nu-și mai amintește cum era înainte. Cine ce a schimbat? Cum recuperezi pagina veche?

Programatorii au problema asta în fiecare zi, cu sute de fișiere. Așa că folosesc un
program care ține minte pentru ei fiecare versiune a proiectului. Programul acesta e
**Git**.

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
istoricul și se schimbă după fiecare comandă pe care o rulezi. Hai să-l citim de sus în
jos.

**Graful.** Fiecare punct e un commit. Cel mai nou commit e sus, iar cel mai vechi jos.
Linia dintre două puncte arată care commit a venit după care. Lângă fiecare punct vezi:

- un cod scurt de șapte litere și cifre, de exemplu `5314f7f`. Acesta e **id-ul**
  commit-ului, numele lui. Ne uităm la el imediat;
- mesajul commit-ului, de exemplu `Add a footer`.

**Etichetele.** Lângă punctul de sus sunt două etichete mici:

- `main` e numele liniei de istoric pe care lucrează echipa. Stă mereu pe cel mai nou
  commit al acelei linii. Mai târziu în curs o să-ți faci propriile linii;
- `HEAD →` arată unde ești **tu** acum. Aici ești pe `main`.

**Modificate și În staging.** Sub graf sunt două liste de fișiere. Ele arată munca care
nu e încă într-un commit. Azi amândouă spun „Nimic”, pentru că nimeni n-a schimbat
vreun fișier de la ultimul commit. În lecțiile următoare se umplu, iar fiecare fișier
primește în față o literă, de exemplu `M` de la „modified” (modificat). Înveți fiecare
literă atunci când ai nevoie de ea prima oară.

**Stash-uri.** Un număr care rămâne 0 multă vreme. Numără munca pe care o pui deoparte
pentru mai târziu. Afli despre el spre finalul cursului.

Nu trebuie să ții minte toate astea acum. Întoarce-te la lecția asta oricând nu e clară
o parte din panou. Iar dacă ai nevoie de mai mult loc, apasă pe titlul panoului ca să-l
strângi.

### Cum citești istoricul

Panoul arată o variantă scurtă a istoricului. Terminalul îl poate arăta pe tot. Ca să-l
ceri de la Git, scrie:

```bash
git log
```

Fiecare comandă Git arată așa: întâi cuvântul `git`, apoi numele comenzii. Git îți
răspunde cu lista de commit-uri, cel mai nou primul. Iată primul:

```text
commit 5314f7f20ee366191908174abcd59d3c08dd8ae0
Author: Diego Herrera <diego@example.com>
Date:   Fri Mar 6 12:10:00 2026 +0000

    Add a footer
```

Hai să-l citim rând cu rând:

- `commit 5314f7f20ee3...` e id-ul commit-ului, scris întreg;
- `Author` e persoana care l-a făcut, cu emailul ei;
- `Date` e momentul în care l-a făcut. `+0000` de la final e fusul orar;
- rândul care începe mai la dreapta e **mesajul**. Diego a adăugat un subsol (footer)
  paginii.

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
**id-ul scurt**. Aproape mereu îi ajung lui Git ca să știe la ce commit te referi. Ăsta
e codul pe care l-ai văzut în panou: `5314f7f` e începutul lui
`5314f7f20ee366191908174abcd59d3c08dd8ae0`.

---

## Misiune: Cunoaște echipa

Înainte să schimbi ceva, cunoaște proiectul. Afișează tot istoricul din `cyberstars`
și află cine a pornit site-ul și cine a adăugat clasamentul (leaderboard).

**Rezultat așteptat**

Vezi șase commit-uri, de la primul, jos, până la cel mai nou, sus, fiecare cu autorul
lui.
