```message
Camille: Pagina „Despre” e gata, o pui în următorul commit? Doar pagina, te rog. Culorile mele din style.css erau doar un test, nu sunt gata.
```

Un commit nu ia toate schimbările din folder. Tu alegi ce intră în el. De ce? Pentru că
uneori ai schimbat două lucruri și doar unul e gata, ca la Camille aici: pagina ei e
gata, culorile nu.

Locul în care pui schimbările alese e **zona de staging**. Gândește-te la ea ca la o
cutie pe care o pregătești de trimis. Pui lucrurile în cutie unul câte unul, iar când
ești mulțumit, o închizi și o trimiți. Închiderea cutiei e commit-ul.

Așa că o schimbare trece prin trei locuri:

1. **folderul de lucru**, unde îți schimbi fișierele;
2. **zona de staging**, cutia. Pui o schimbare acolo cu **git add**;
3. **istoricul**. Cutia ajunge acolo cu `git commit`, în lecția următoare.

Uită-te cum se mută cele două fișiere:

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

`git add` primește numele fișierelor de pus în cutie:

```bash
git add notes.txt todo.txt
```

Mai există și `git add .`, unde punctul înseamnă „folderul ăsta”. Ia toate schimbările
din folderul în care ești și din toate folderele din el. E rapid, dar ia tot, chiar și
ce nu voiai să pui în commit. Când nu ești sigur, numește fișierele unul câte unul.

După `git add`, `git status` arată fișierul sub un titlu nou, "Changes to be committed":
fișierul e **în staging**, e în cutie. În panou trece de la Modificate la În staging. Un
fișier nou apare acolo cu un `A`, de la „added” (adăugat).

Un lucru îi surprinde pe toți la început. Dacă schimbi din nou un fișier după
`git add`, schimbarea nouă nu e în cutie. Git a pus fișierul în cutie așa cum era în
momentul `git add`, ca o fotografie. Așa că după o schimbare nouă, adaugă fișierul din
nou.

---

## Misiune: Doar pagina

Pune `about.html`, pagina Camillei, în zona de staging pentru următorul commit.
Testul ei din `style.css` nu trebuie să intre.

**Rezultat așteptat**

`git status` arată `about.html` la "Changes to be committed", iar `style.css` tot la
"Changes not staged for commit".
