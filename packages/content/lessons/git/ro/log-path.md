```message
Camille: Stilul paginii s-a schimbat mult din martie. Ce commit-uri au atins style.css? Doar pe alea.
```

Ca să vezi istoricul unui singur fișier sau folder, dă-i lui `git log` calea lui, după
`--`:

```bash
git log --oneline -- lessons
```

Acum Git păstrează doar commit-urile care au schimbat ceva în `lessons`.

La ce folosește `--`? Înseamnă „tot ce urmează e o cale, nu o opțiune sau numele unui
branch”. De cele mai multe ori Git ar ghici și fără el, dar cu `--` comanda înseamnă
mereu același lucru, chiar și când un fișier are același nume ca un branch.

Merg și mai multe căi: `git log -- index.html style.css`. Iar celelalte opțiuni se
combină: `git log --author=Diego -- index.html` arată commit-urile lui Diego în pagina
principală.

---

## Misiune: Istoria stilului

Afișează commit-urile care au schimbat `style.css`, fiecare pe un rând.

**Rezultat așteptat**

Fiecare commit care a schimbat `style.css`, cel mai nou primul, fiecare pe un rând.
