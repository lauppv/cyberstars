Orice scrii de două ori poți salva într-un fișier și rula din nou. Asta e tot ce
înseamnă un **script**: comenzi într-un fișier text, rulate una după alta, ca și cum le-ai
scrie tu.

Un fișier `hello.sh` cu aceste două linii:

```bash
echo "Files here:"
ls
```

rulează cu **bash**, programul care îți citește comenzile și în acest terminal:

Folderul de exercițiu de mai jos are deja acel `hello.sh`; panoul lui de fișiere îl arată. Rulează-l:

```playground
hello
```

```bash
bash hello.sh
```

```text
Files here:
hello.sh
notes.txt
photos
```

Prima linie e `echo`-ul, restul e ce a găsit `ls`, inclusiv scriptul însuși. Deschide
`hello.sh` în panoul de fișiere, adaugă la final o linie `pwd`, salvează și rulează-l din
nou.

Scriptul rulează în folderul din care îl pornești, nu în folderul în care e salvat. Așa
că `bash ~/tools/hello.sh` rulat în `photos` listează `photos`. Asta face un script util:
îl scrii o dată, îl rulezi oriunde. Terminalul ăsta de exercițiu stă în `photos`, iar
scriptul e în `~/tools`:

```playground
anywhere
```

```bash
bash ~/tools/hello.sh
```

```text
Files here:
beach.jpg
mountains.jpg
```

Pozele din `photos`, unde stai, nu ce conține `tools`.

Terminația `.sh` e doar un obicei care le spune oamenilor că e un script de shell; bash
nu are nevoie de ea.

Liniile care încep cu `#` sunt **comentarii**: bash le sare, iar ele îi spun
următorului cititor (adesea tu, peste o lună) la ce folosește scriptul.

### Cum scrii un fișier aici

Panoul de fișiere de lângă terminal deschide un fișier într-un editor: dai click pe
numele lui, scrii și apeși Salvează (Ctrl+S). Panoul deschide fișiere care există deja,
așa că întâi creezi unul gol cu `touch`, apoi îl deschizi.

---

## Misiune: Privirea, salvată

Pe fiecare server nou începi la fel: o privire în folderul de loguri, apoi finalul
logului de acces. Salvează asta într-un script.

Scrie `.cache-sync/tools/look.sh`: rulat în orice folder, listează acel folder, apoi
afișează ultimele trei linii din `access.log`-ul de acolo. Apoi rulează-l cu `bash` în
folderul de loguri al Halvenor.

Scriptul tău va fi rulat și în foldere pe care nu le-ai văzut.

**Rezultat așteptat**

În orice folder cu un `access.log`, scriptul afișează lista folderului, apoi ultimele trei
linii din acel log. L-ai rulat în folderul de loguri al Halvenor.
