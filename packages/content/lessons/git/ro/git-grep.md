```message
Diego: Vreau să redenumesc clasa dark în night. Ce fișiere folosesc dark?
```

**git grep** caută un text în fișierele pe care le urmărește Git, ca `grep -r`, dar
mai repede și fără să umble prin `.git` sau prin fișierele pe care Git le ignoră.

```bash
git grep -n dark
```

```text
index.html:7:<body class="dark">
style.css:14:body.dark {
```

`-n` adaugă numărul fiecărui rând. `-l` arată doar fișierele, iar cu `-i` literele
mari și mici nu mai contează. Citește fișierele tale așa cum sunt acum, salvate sau
nu.

Poate căuta și într-un commit mai vechi: dă-i-l după text.

```bash
git grep -n footer HEAD~5
```

---

## Misiune: Unde e dark?

Afișează numele fișierelor urmărite de Git care conțin `dark`, și doar numele lor.

**Rezultat așteptat**

Fișierele care folosesc `dark`, fiecare pe un rând.
