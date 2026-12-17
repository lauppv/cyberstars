Nimeni nu ține minte toate opțiunile tuturor comenzilor. Oamenii care lucrează într-un
terminal le caută de multe ori pe zi, iar Linux ține răspunsurile chiar pe mașină.

Majoritatea comenzilor afișează un scurt rezumat al opțiunilor lor cu `--help`:

Încearcă în terminalul de exercițiu de mai jos:

```playground
help
```

```bash
mkdir --help
```

```text
Usage: mkdir [OPTION]... DIRECTORY...
Create the DIRECTORY(ies), if they do not already exist.

Mandatory arguments to long options are mandatory for short options too.
  -m, --mode=MODE   set file mode (as in chmod), not a=rwx - umask
  -p, --parents     no error if existing, make parent directories as needed,
                    with their file modes unaffected by any -m option.
  -v, --verbose     print a message for each created directory
...
```

Acestea sunt primele lui linii. `Usage` arată cum o apelezi, apoi fiecare opțiune are o
linie: numele scurt, numele lung și ce face. Caută `-p`: numele lui lung este
`--parents`.

Varianta lungă este **manualul**, deschis cu **man** și numele comenzii:

```playground
manual
```

```bash
man mkdir
```

```text
MKDIR(1)                         User Commands                        MKDIR(1)

NAME
       mkdir - make directories

SYNOPSIS
       mkdir [OPTION]... DIRECTORY...
...
```

O pagină de manual are mereu aceleași părți: **NAME** (o linie despre ce face),
**SYNOPSIS** (cum o apelezi; ce e între `[ ]` poate lipsi, iar `...` înseamnă „unul sau
mai multe”), **DESCRIPTION** cu toate opțiunile și adesea **EXAMPLES** și **SEE ALSO**.

Pe calculatorul tău, `man` arată pagina câte un ecran pe rând: bara de spațiu trece la
ecranul următor, `/cuvânt` caută un cuvânt, `n` sare la următoarea potrivire, iar `q`
iese. Aici terminalul nu are un ecran pe care să dea pagini, așa că pagina vine toată
deodată și urci ca s-o citești.

O opțiune are adesea un nume scurt și unul lung: `-p` și `--parents` sunt același lucru.

---

## Misiune: În nicio lecție

Adminii își trec schimbările într-un formular care primește numele fișierelor pe o
singură linie, despărțite prin virgule. Stai unde ești și fă-l pe `ls` să listeze
fișierele de configurare exact așa.

Nicio lecție nu a arătat cum. Răspunsul e în ajutorul lui `ls`.

**Rezultat așteptat**

Numele fișierelor de configurare sunt pe o linie, cu o virgulă și un spațiu între ele,
iar tu ai căutat cum în manual sau în ajutor.
