```message
Camille: Stilul paginii s-a schimbat mult din martie. Ce commit-uri au atins style.css? Doar pe alea.
```

Dă-i lui `git log` o cale după `--` și păstrează doar commit-urile care au schimbat
fișierul sau folderul ăla:

```bash
git log --oneline -- lessons
```

`--` înseamnă „ce urmează sunt căi, nu branch-uri sau opțiuni”. Git poate ghici des
și fără el, dar cu el comanda se citește mereu la fel.

Merg și mai multe căi: `git log -- index.html style.css`. Și celelalte opțiuni se
combină cu ele: `git log --author=Diego -- index.html` sunt commit-urile lui Diego pe
pagina principală.

---

## Misiune: Istoria stilului

Afișează commit-urile care au schimbat `style.css`, fiecare pe un rând.

**Rezultat așteptat**

Fiecare commit care a schimbat `style.css`, cel mai nou primul, fiecare pe un rând.
