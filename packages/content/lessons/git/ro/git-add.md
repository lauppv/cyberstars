```message
Camille: Am făcut un fișier nou, file4, și e gata. Îl pui în următorul commit? Doar file4, te rog. Schimbarea mea din file2 a fost doar un test, nu e gata.
```

Un commit nu ia toate schimbările din folder. Tu alegi ce intră în el. De ce? Pentru că
uneori ai schimbat două lucruri și doar unul e gata, ca la Camille aici: `file4` al ei
e gata, schimbarea din `file2` nu.

Locul în care pui schimbările alese e **zona de staging**. Gândește-te la ea ca la o
cutie pe care o pregătești de trimis. Pui lucrurile în cutie unul câte unul, iar când
ești mulțumit, o închizi și o trimiți. Închiderea cutiei e commit-ul.

Așa că o schimbare trece prin trei locuri:

1. **folderul de lucru**, unde îți schimbi fișierele;
2. **zona de staging**, cutia. Pui o schimbare acolo cu **git add**;
3. **istoricul**. Cutia ajunge acolo cu `git commit`, în lecția următoare.

Uită-te cum se mută două fișiere, într-un repo de exerciții unde `note4`, cel nou, e
gata, iar schimbarea din `note2` nu:

```places
{
  "steps": [
    {
      "caption": "În repo-ul de exerciții, note4 e un fișier nou, iar note2 are o schimbare. Ambele schimbări sunt doar în folderul de lucru.",
      "folder": [
        "note2",
        "note4"
      ],
      "staged": [],
      "history": [
        "Change note1",
        "Add note3"
      ]
    },
    {
      "caption": "git add pune note4 în zona de staging. note2 rămâne unde era.",
      "command": "git add note4",
      "folder": [
        "note2"
      ],
      "staged": [
        "note4"
      ],
      "history": [
        "Change note1",
        "Add note3"
      ]
    },
    {
      "caption": "Următorul commit ia doar ce e în zona de staging.",
      "command": "git commit -m \"Add note4\"",
      "folder": [
        "note2"
      ],
      "staged": [],
      "history": [
        "Add note4",
        "Change note1",
        "Add note3"
      ]
    }
  ]
}
```

`git add` primește numele fișierelor de pus în cutie:

```bash
git add note1 note3
```

Mai există și `git add .`, unde punctul înseamnă „folderul ăsta”. Ia toate schimbările
din folderul în care ești și din toate folderele din el. E rapid, dar ia tot, chiar și
ce nu voiai să pui în commit. Când nu ești sigur, numește fișierele unul câte unul.

Încearcă în locul de joacă, pe același repo de exerciții: pune `note4` în cutie, doar
pe el, apoi întreabă-l pe `git status`:

```playground
two-changes
```

```bash
git add note4
git status
```

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	new file:   note4

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   note2
```

`git status` arată `note4` sub un titlu nou, "Changes to be committed": fișierul e
**în staging**, e în cutie. `note2` rămâne la "Changes not staged".

Un lucru îi surprinde pe toți la început. Dacă schimbi din nou un fișier după
`git add`, schimbarea nouă nu e în cutie. Git a pus fișierul în cutie așa cum era în
momentul `git add`, ca o fotografie. Așa că după o schimbare nouă, adaugă fișierul din
nou.

---

## Misiune: Doar file4

Pune `file4` al Camillei în zona de staging pentru următorul commit. Testul ei din
`file2` nu trebuie să intre.

**Rezultat așteptat**

`git status` arată `file4` la "Changes to be committed", iar `file2` tot la
"Changes not staged for commit".
