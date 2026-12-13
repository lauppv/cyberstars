```message
Oliver: Am văzut streak.js, frumos! Înainte să dai push: un commit pentru contor, unul pentru pagina principală, te rog. Review-urile sunt mult mai ușoare așa.
```

Ai scris feature-ul: un fișier nou, `streak.js`, care numără zilele, și două rânduri
noi în `index.html` care arată numărul și încarcă scriptul. Acum salvează-l în
commit-uri.

Un feature are de obicei mai multe commit-uri, fiecare un pas care are sens singur:

- fiecare commit face un singur lucru, iar mesajul lui spune ce;
- după fiecare commit, proiectul merge.

Așa, cine face review citește feature-ul pas cu pas, iar dacă un pas are o problemă,
poate fi anulat singur, cu revert.

Uită-te înainte de fiecare commit, cum ai învățat la început: `git status` pentru ce
s-a schimbat, `git diff` pentru cum, `git diff --staged` pentru ce intră în commit.

---

## Misiune: Commit cu commit

Pe `streak`, fă două commit-uri, în ordinea asta:

1. `streak.js`, cu mesajul `Add the streak counter`;
2. schimbările din `index.html`, cu mesajul `Show the streak on the home page`.

**Rezultat așteptat**

`streak` e cu două commit-uri înaintea lui `main`, fiecare cu câte un fișier, iar
`git status` spune că folderul de lucru e curat.
