```message
Oliver: Am văzut streak.js-ul tău, super! Înainte să dai push: un commit pentru contor, apoi unul pentru pagina principală, te rog. Review-urile sunt mult mai ușoare așa.
```

Ai scris funcția: un fișier nou, `streak.js`, care numără zilele, și două rânduri noi în
`index.html`, care arată numărul și încarcă scriptul. Acum salveaz-o în commit-uri.

O funcție înseamnă de obicei mai multe commit-uri, fiecare un pas care are sens singur:

- fiecare commit face un singur lucru, iar mesajul lui spune ce;
- fiecare commit lasă proiectul funcțional.

Așa cineva care verifică munca o poate citi pas cu pas, ca pe capitolele unei povești.
Iar dacă un pas are o problemă, poate fi anulat singur, cu revert.

Uită-te înainte de fiecare commit, cum ai învățat chiar la început: `git status` pentru
ce s-a schimbat, `git diff` pentru cum și `git diff --staged` pentru ce intră.

---

## Misiune: Commit cu commit

Pe `streak`, fă commit cu munca ta cum a cerut Oliver: întâi contorul, apoi pagina principală, fiecare commit cu un fișier și un mesaj care spune ce face.

**Rezultat așteptat**

`streak` e cu două commit-uri înaintea lui `main`, întâi contorul, fiecare cu un fișier, iar `git status` spune că working tree-ul e curat.
