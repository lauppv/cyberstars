Căile sunt peste tot: în fișierele de configurare, în mesajele de eroare, în orice ghid.
Unele pornesc de la rădăcină, altele de unde stai, iar citirea lor corectă economisește
mult timp.

O **cale absolută** începe cu `/` și înseamnă același lucru oriunde ai fi:
`/home/student/projects/blog`.

O **cale relativă** nu începe cu `/`. Pornește din folderul de lucru:

| Cale          | Înseamnă                                      |
| ------------- | --------------------------------------------- |
| `blog`        | folderul `blog` din folderul în care ești     |
| `./blog`      | același lucru: `.` este folderul în care ești |
| `../photos`   | `photos`, lângă folderul în care ești         |
| `../../music` | `music`, două niveluri mai sus                |

Deci dacă stai în `/home/student/projects`, atunci `ls ../photos` listează
`/home/student/photos`, iar tu rămâi unde ești. Terminalul de exercițiu de mai jos stă
în `/home/student/projects`:

```playground
relative
```

```bash
ls ../photos
```

```text
beach.jpg
```

Asta conține `photos`, de lângă `projects`. Scrie `pwd` după aceea: ești tot în
`projects`.

**tree** desenează un folder și tot ce e sub el:

```playground
tree
```

```bash
tree projects
```

```text
projects
|-- blog
|   |-- drafts
|   `-- index.html
`-- shop
    `-- prices.txt

4 directories, 2 files
```

Fiecare pas spre dreapta e un nivel mai jos: `drafts` și `index.html` sunt în `blog`.
Numărătoarea de la final ia și `projects`, deci patru foldere. Pe calculatorul tău,
liniile pot fi desenate cu alte semne, dar forma e aceeași.

`tree -L 1` se oprește după un nivel, `tree -L 2` după două: util la un folder mare.
`tree -d` desenează doar folderele. Încearcă `tree -L 1 projects` aici: rămân doar
`blog` și `shop`.

---

## Misiune: De unde stai

Du-te în folderul în care Halvenor își ține exporturile de clienți. Apoi, fără să ieși
din el, listează folderul de configurare al băncii cu o cale care pornește de unde stai.

**Rezultat așteptat**

Stai în folderul de exporturi, iar numele fișierelor de configurare sunt pe ecran.
