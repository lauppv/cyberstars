```message
Camille: Hopa. Am încercat un fundal roz în style.css și acum tot site-ul e roz. Poți pune fișierul înapoi cum era? Lasă linkul tău din index.html, ăla e bun.
```

Toată lumea mai strică lucruri. Cel mai bun lucru la Git e că aproape orice greșeală
se poate anula. Partea asta a cursului e despre cum anulezi.

Cazul cel mai simplu: ai schimbat un fișier, nu l-ai pus în staging și îl vrei înapoi
cum era în ultimul commit. **git restore** face asta:

```bash
git restore menu.css
```

Fișierul revine la versiunea din ultimul commit. Celelalte fișiere ale tale rămân cum
sunt.

Atenție: schimbările pe care le arunci n-au fost salvate niciodată într-un commit,
așa că Git nu le poate aduce înapoi. Rulează întâi `git diff` dacă nu ești sigur ce ai
pierde.

### Mai multe fișiere

`git restore` primește mai multe nume, iar `.` înseamnă toate fișierele din folder:

```bash
git restore menu.css footer.css
git restore .
```

`git restore .` e o mătură mare. Aici ți-ar lua și linkul din `index.html`.

O să vezi și varianta mai veche pentru același lucru, `git checkout -- menu.css`.
Merge și ea, dar `git restore` e comanda făcută special pentru asta.

---

## Misiune: Fără roz

Pune `style.css` înapoi cum era în ultimul commit. Linkul tău din `index.html` trebuie
să rămână.

**Rezultat așteptat**

`git status` arată doar `index.html` ca fișier schimbat.
