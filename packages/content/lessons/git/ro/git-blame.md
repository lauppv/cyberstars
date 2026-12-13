```message
Lukas: Cineva a pus un punct la sfârșitul footer-ului, și Maya zice că nu-și are locul acolo. Cine a scris rândul ăla? Aș vrea să-l întreb de ce.
```

**git blame** îți arată, pentru fiecare rând dintr-un fișier, ultimul commit care l-a
schimbat:

```bash
git blame menu.css
```

```text
^02bc6aa (Lena Fischer 2026-01-12 09:20:00 +0000 1) nav {
a17e0b31 (Tom Becker   2026-02-03 15:02:00 +0000 2)   color: gold;
^02bc6aa (Lena Fischer 2026-01-12 09:20:00 +0000 3) }
```

Fiecare rând începe cu id-ul scurt al commit-ului, apoi autorul, data și numărul
rândului, iar la final rândul în sine. Un `^` în fața id-ului înseamnă că rândul vine
chiar din primul commit.

Numele sună dur ("blame" înseamnă „a da vina”), dar nu e vorba să dai vina pe cineva.
Răspunde la întrebarea „de ce arată rândul ăsta așa?”: cu id-ul, `git show` îți
deschide commit-ul și mesajul lui.

Pentru un fișier lung, `-L` arată doar câteva rânduri: `git blame -L 10,12 menu.css`.

---

## Misiune: Cine a scris footer-ul?

Arată cine a schimbat ultimul fiecare rând din `index.html`.

**Rezultat așteptat**

Fiecare rând din `index.html`, cu commit-ul și autorul lui. Rândul cu footer-ul îți
dă numele persoanei pe care o caută Lukas.
