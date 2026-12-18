```message
Lukas: Cineva a pus un punct la sfârșitul footer-ului, iar Maya zice că n-are ce căuta acolo. Cine a scris rândul ăla? Aș vrea să-l întreb de ce. Apoi te rog scoate-l.
```

**git blame** arată, pentru fiecare rând al unui fișier, ultimul commit care l-a
schimbat. Încearcă în locul de joacă, pe culorile repo-ului de exerciții:

```playground
history
```

```bash
git blame colours.css
```

```text
018aa374 (Sofia Rossi 2026-02-03 14:05:00 +0000 1) h1 {
670c6aba (Sofia Rossi 2026-02-06 12:10:00 +0000 2)   color: teal;
018aa374 (Sofia Rossi 2026-02-03 14:05:00 +0000 3) }
```

Fiecare rând începe cu id-ul scurt al commit-ului, apoi, în paranteze, autorul, data și
numărul rândului, iar după paranteze rândul propriu-zis. Un `^` în fața id-ului înseamnă
că rândul vine din primul commit: `git blame home.html` în locul de joacă începe
majoritatea rândurilor cu `^b07ca94`, primul commit al lui Lukas.

Numele („blame” înseamnă a da vina) sună dur, dar nu e despre a da vina pe cineva.
Răspunde la întrebarea „de ce e rândul ăsta așa?”: cu id-ul, `git show` deschide
commit-ul și mesajul lui, care ar trebui să spună de ce.

Pentru un fișier lung, `-L` arată doar câteva rânduri: `git blame -L 7,8 home.html`
arată rândurile 7 și 8.

Ca să schimbi rândul în sine, `sed -i 's/old/new/' file` din lecțiile despre rebase face
asta. În tiparul lui, `.` ține locul oricărui caracter, așa că un punct adevărat se scrie
`\.`.

---

## Misiune: Cine a scris footer-ul?

Află cine a schimbat ultimul rândul cu footer-ul din `index.html`, apoi scoate punctul din el într-un commit al tău. Restul paginii rămâne cum e.

**Rezultat așteptat**

Git ți-a arătat cine a scris rândul cu footer-ul, iar cel mai nou commit al tău scoate punctul și nu schimbă nimic altceva.
