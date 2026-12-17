Permisiunile sunt mereu despre **cine** întreabă. Înainte să te întrebi de ce o ușă e
închisă, verifică ce cont folosești.

**whoami** afișează numele tău de utilizator:

Încearcă în terminalul de exercițiu de mai jos:

```playground
who
```

```bash
whoami
```

```text
student
```

Terminalul de exercițiu rulează ca `student`, la fel ca terminalul misiunilor tale.

**id** spune mai mult: numărul tău de utilizator (uid), grupul tău principal (gid) și
fiecare grup din care faci parte.

```playground
groups
```

```bash
id
```

```text
uid=1000(student) gid=1000(student) groups=1000(student)
```

Aici `student` e într-un singur grup, al lui. Pe un calculator de la muncă vei vedea
adesea mai multe, ca `27(sudo)` sau `100(users)`.

Un grup le dă membrilor lui cele trei litere din mijloc ale lui `ls -l`. Dacă faci parte
dintr-un grup ca `sudo` sau `wheel`, de obicei poți rula comenzi ca **root**, utilizatorul
care poate face orice, cu `sudo` în față: acela e contul pe care îl vrea orice atacator.

`groups` afișează doar grupurile. `ls -ld folder` arată permisiunile folderului însuși, în
loc să listeze ce e în el.

---

## Misiune: Al cui e contul acesta?

Înainte să mergi mai departe, fii sigur ce poate face acest cont. Arată-ți numele de
utilizator, apoi fiecare număr și grup pe care îl are contul tău.

**Rezultat așteptat**

Numele tău de utilizator e pe ecran, la fel și linia întreagă pe care o afișează `id`
pentru contul tău.
