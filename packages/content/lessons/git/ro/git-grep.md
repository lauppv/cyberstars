```message
Diego: Vreau să redenumesc clasa dark în night. Ce fișiere folosesc dark?
```

**git grep** caută un text în fișierele pe care le urmărește Git. E ca `grep -r` din
cursul de Linux, dar mai rapid, și nu intră niciodată în `.git` sau în fișierele pe care
Git le ignoră.

Încearcă în locul de joacă, pe repo-ul de exerciții:

```playground
history
```

```bash
git grep -n Practice
```

```text
README.md:1:# Practice
home.html:4:  <title>Practice</title>
home.html:7:  <h1>Practice</h1>
```

Fiecare rând dă fișierul, numărul rândului și rândul propriu-zis. `-n` adaugă numerele
rândurilor, `-l` arată doar numele fișierelor, iar `-i` nu ține cont de literele mari.
Caută în fișierele tale așa cum sunt acum, fie că sunt într-un commit, fie că nu.

Poate căuta și într-un commit mai vechi: dă commit-ul după text.

```bash
git grep -n orange HEAD~5
```

```text
HEAD~5:colours.css:2:  color: orange;
```

Azi titlul e teal, așa că `git grep orange` singur nu găsește nimic. Cu cinci commit-uri
în urmă era încă orange.

---

## Misiune: Unde e dark?

Afișează numele fișierelor urmărite de Git care conțin `dark`, și doar numele lor.

**Rezultat așteptat**

Fișierele care folosesc `dark`, fiecare pe un rând.
