Permisiunile sunt mereu despre **cine** întreabă. Înainte să te întrebi de ce o ușă e
închisă, verifică ce cont folosești.

**whoami** afișează numele tău de utilizator:

```bash
whoami
```

```text
ana
```

**id** spune mai mult: numărul tău de utilizator (uid), grupul tău principal (gid) și
fiecare grup din care faci parte.

```bash
id
```

```text
uid=1001(ana) gid=1001(ana) groups=1001(ana),27(sudo),100(users)
```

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
