```message
Camille: Pagina „Despre” e gata, o pui în următorul commit? Doar pagina, te rog. Culorile mele din style.css erau doar un test, nu sunt gata.
```

Un commit nu ia toate schimbările din folder. Tu alegi ce intră. Locul în care pui
schimbările alese este **zona de staging**: gândește-te la ea ca la o cutie pe care o
umpli înainte s-o închizi și s-o trimiți.

Așa că o schimbare trece prin trei locuri:

1. **folderul de lucru**, unde schimbi fișierele;
2. **zona de staging**, cu **git add**;
3. **istoricul**, cu `git commit`, în lecția următoare.

```places
{
  "steps": [
    {
      "caption": "Ai scris about.html și ai schimbat style.css. Ambele schimbări sunt doar în folderul tău de lucru.",
      "folder": [
        "about.html",
        "style.css"
      ],
      "staged": [],
      "history": [
        "Add a footer",
        "Make the title bigger"
      ]
    },
    {
      "caption": "git add pune about.html în zona de staging. style.css rămâne unde era.",
      "command": "git add about.html",
      "folder": [
        "style.css"
      ],
      "staged": [
        "about.html"
      ],
      "history": [
        "Add a footer",
        "Make the title bigger"
      ]
    },
    {
      "caption": "Următorul commit ia doar ce e în zona de staging.",
      "command": "git commit -m \"Add the about page\"",
      "folder": [
        "style.css"
      ],
      "staged": [],
      "history": [
        "Add the about page",
        "Add a footer",
        "Make the title bigger"
      ]
    }
  ]
}
```

`git add` ia fișierele pe care le numești:

```bash
git add notes.txt todo.txt
```

`git add .` ia toate schimbările din folderul în care ești și din cele de sub el. E
rapid, dar ia tot, chiar și ce nu voiai să pui în commit. Numește fișierele când nu
ești sigur.

După `git add`, `git status` arată fișierul la "Changes to be committed": e în
staging. Dacă schimbi fișierul din nou după ce l-ai adăugat, schimbarea nouă nu e în
staging. Git a pus în staging fișierul așa cum era când ai rulat `git add`, așa că
adaugă-l din nou.

---

## Misiune: Doar pagina

Pune `about.html`, pagina Camillei, în zona de staging pentru următorul commit.
Testul ei din `style.css` nu trebuie să intre.

**Rezultat așteptat**

`git status` arată `about.html` la "Changes to be committed", iar `style.css` tot la
"Changes not staged for commit".
