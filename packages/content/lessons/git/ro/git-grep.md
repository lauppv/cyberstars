```message
Diego: Vreau să redenumesc clasa dark în night. Ce fișiere folosesc dark?
```

**git grep** caută un text în fișierele pe care le urmărește Git. E ca `grep -r` din
cursul de Linux, dar mai rapid, și nu intră niciodată în `.git` sau în fișierele pe care
Git le ignoră.

```bash
git grep -n dark
```

```text
index.html:7:<body class="dark">
style.css:14:body.dark {
```

Fiecare rând dă fișierul, numărul rândului și rândul propriu-zis. `-n` adaugă numerele
rândurilor, `-l` arată doar numele fișierelor, iar `-i` nu ține cont de literele mari.
Caută în fișierele tale așa cum sunt acum, fie că sunt într-un commit, fie că nu.

Poate căuta și într-un commit mai vechi: dă commit-ul după text.

```bash
git grep -n footer HEAD~5
```

---

## Misiune: Unde e dark?

Afișează numele fișierelor urmărite de Git care conțin `dark`, și doar numele lor.

**Rezultat așteptat**

Fișierele care folosesc `dark`, fiecare pe un rând.
