```message
Lukas: Cineva a pus un punct la sfârșitul footer-ului, și Maya zice că nu-și are locul acolo. Cine a scris rândul ăla? Aș vrea să-l întreb de ce.
```

**git blame** arată, pentru fiecare rând al unui fișier, ultimul commit care l-a
schimbat:

```bash
git blame menu.css
```

```text
^02bc6aa (Lena Fischer 2026-01-12 09:20:00 +0000 1) nav {
a17e0b31 (Tom Becker   2026-02-03 15:02:00 +0000 2)   color: gold;
^02bc6aa (Lena Fischer 2026-01-12 09:20:00 +0000 3) }
```

Fiecare rând începe cu id-ul scurt al commit-ului, apoi, în paranteze, autorul, data și
numărul rândului, iar după paranteze rândul propriu-zis. Un `^` în fața id-ului înseamnă
că rândul vine din primul commit.

Numele („blame” înseamnă a da vina) sună dur, dar nu e despre a da vina pe cineva.
Răspunde la întrebarea „de ce e rândul ăsta așa?”: cu id-ul, `git show` deschide
commit-ul și mesajul lui, care ar trebui să spună de ce.

Pentru un fișier lung, `-L` arată doar câteva rânduri: `git blame -L 10,12 menu.css`
arată rândurile de la 10 la 12.

---

## Misiune: Cine a scris footer-ul?

Arată cine a schimbat ultimul fiecare rând din `index.html`.

**Rezultat așteptat**

Fiecare rând din `index.html`, cu commit-ul și autorul lui. Rândul cu footer-ul îți
dă numele persoanei pe care o caută Lukas.
