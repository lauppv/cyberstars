```message
Camille: Stilul paginii s-a schimbat mult din martie. Ce commit-uri au atins style.css? Doar pe alea.
```

Ca să vezi istoricul unui singur fișier sau folder, dă-i lui `git log` calea lui, după
`--`:

Încearcă în locul de joacă, pe repo-ul de exerciții:

```playground
history
```

```bash
git log --oneline -- lessons
```

```text
36b2078 Add a lesson about lists
017afad Add a lesson about loops
```

Din cele zece commit-uri ale lui, Git le păstrează doar pe cele două care au schimbat
ceva în `lessons`.

La ce folosește `--`? Înseamnă „tot ce urmează e o cale, nu o opțiune sau numele unui
branch”. De cele mai multe ori Git ar ghici și fără el, dar cu `--` comanda înseamnă
mereu același lucru, chiar și când un fișier are același nume ca un branch.

Merg și mai multe căi: `git log -- home.html colours.css`. Iar celelalte opțiuni se
combină: `git log --author=Camille -- home.html` arată commit-urile Camillei în pagina
principală.

---

## Misiune: Istoria stilului

Afișează commit-urile care au schimbat `style.css`, fiecare pe un rând.

**Rezultat așteptat**

Fiecare commit care a schimbat `style.css`, cel mai nou primul, fiecare pe un rând.
