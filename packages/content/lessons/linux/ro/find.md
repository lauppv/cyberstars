Un fișier al cărui nume ți-l amintești pe jumătate, undeva pe disc. `grep` caută în
interiorul fișierelor; **find** caută fișierele însele.

`find` primește de unde să pornească, apoi ce să caute. `-name` se potrivește cu numele
fișierului, cu aceleași wildcard-uri ca shell-ul:

Încearcă în folderul de exercițiu de mai jos:

```playground
search
```

```bash
find projects -name '*.html'
```

```text
projects/shop/old/cart.html
projects/shop/cart.html
projects/blog/index.html
```

Trei pagini, una dintre ele două foldere mai jos. `cart.js` și `post.md` nu se termină
în `.html`, așa că rămân pe dinafară. `find` le listează în ordinea în care le întâlnește,
nu după nume.

Trece prin fiecare folder de sub punctul de pornire, la orice adâncime, și afișează
fiecare cale găsită. `.` ca punct de pornire înseamnă „aici”.

Câteva detalii:

- Pune modelul între ghilimele, ca shell-ul să-i dea lui `find` `*.html`, în loc să-l
  înlocuiască cu numele din folderul în care stai.
- `-iname` nu ține cont de literele mari și mici.
- `-type f` păstrează doar fișierele, `-type d` doar folderele: încearcă
  `find projects -type d`.
- Folderele în care nu are voie să intre afișează `Permission denied`; o lecție de mai
  târziu arată cum ascunzi acest zgomot.

---

## Misiune: Planul

O notiță spune că Owen Pryce a salvat tot planul schemei într-un fișier al cărui nume
începe cu `lantern-plan`. Undeva în folderele Halvenor, printre două sute de fișiere.
Află-i calea.

**Rezultat așteptat**

Pe ecran e calea singurului fișier al cărui nume începe cu `lantern-plan`.
