Uneltele adevărate pornesc după nume, nu sunt date lui `bash`. Două lucruri fac asta
posibil: o primă linie care spune ce rulează fișierul și permisiunea de a-l rula.

Prima linie este **shebang**-ul: `#!` și calea programului care rulează restul.

```bash
#!/bin/bash
echo "Files here:"
ls
```

Permisiunea vine de la **chmod** (change mode). `+x` adaugă dreptul de a rula
(execute):

```bash
chmod +x hello.sh
```

Acum scriptul pornește după calea lui:

```bash
./hello.sh
```

`./` înseamnă „în acest folder”. Fără o cale, `hello.sh` singur e căutat în locurile în
care shell-ul își ține comenzile, nu în folderul în care ești, și nu e găsit (o lecție de
mai târziu schimbă asta). Orice cale merge: și `~/tools/hello.sh` sau
`../tools/hello.sh`.

Fără `+x`, răspunsul e cinstit: `Permission denied`.

Încearcă totul în folderul de exercițiu de mai jos, unde `hello.sh` are shebang, dar încă
nu are `x`. Rulează întâi `./hello.sh` și citește răspunsul, apoi:

```playground
run
```

```bash
chmod +x hello.sh
./hello.sh
```

```text
Files here:
hello.sh
notes.txt
```

`chmod` n-a afișat nimic, iar acum scriptul rulează după calea lui. Scrie doar
`hello.sh`, fără `./`: `command not found`.

`ls -l` arată schimbarea: `-rw-r--r--` devine `-rwxr-xr-x`, câte un `x` pentru fiecare
fel de utilizator. Partea Uși încuiate explică acele litere.

### Cum scrii un fișier aici

Panoul de fișiere de lângă terminal deschide un fișier într-un editor: dai click pe
numele lui, scrii și apeși Salvează (Ctrl+S). Panoul deschide fișiere care există deja,
așa că întâi creezi unul gol cu `touch`, apoi îl deschizi.

---

## Misiune: O unealtă adevărată

`.cache-sync/tools/look.sh` e acolo, din lecția trecută. Fă-l o unealtă adevărată:
dă-i linia care spune că îl rulează bash și permisiunea de a rula.

Apoi du-te în folderul de loguri al Halvenor și pornește-l după calea lui, fără nimic în
fața lui. Încearcă o dată înainte de permisiune, ca să vezi ce spune Linux.

**Rezultat așteptat**

`look.sh` pornește după calea lui, fără nimic în față, și face ce făcea și înainte. Prima
lui linie spune că îl rulează bash.
