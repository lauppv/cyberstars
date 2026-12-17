Proprietarul unui fișier îi poate schimba permisiunile, oricare ar fi ele acum. **chmod**
(change mode) face asta, iar cel mai ușor mod de a scrie schimbarea e cu litere.

În folderul de exercițiu de mai jos, `build.sh` e un script mic. Uită-te la el cu
`ls -l build.sh`, apoi încearcă să-l rulezi cu `./build.sh`:

```playground
run
```

```text
-rw-r--r-- 1 student student 37 Mar  2  2026 build.sh
```

Terminalul răspunde `Permission denied`: proprietarul nu are `x`, așa că nimeni nu îl poate
rula. Dă-i proprietarului dreptul ăsta:

```bash
chmod u+x build.sh
```

`chmod` nu afișează nimic. Uită-te din nou cu `ls -l build.sh`:

```text
-rwxr--r-- 1 student student 37 Mar  2  2026 build.sh
```

Partea proprietarului e acum `rwx`, iar `./build.sh` afișează `Building... done.`

Citește-o în trei părți: **cine** (`u` utilizatorul care îl deține, `g` grupul, `o`
ceilalți, `a` toți trei), **cum** (`+` adaugă, `-` ia, `=` pune exact) și **ce** (`r`, `w`,
`x`).

| Scris               | Face                                                              |
| ------------------- | ----------------------------------------------------------------- |
| `chmod u+x f`       | proprietarul îl poate rula                                        |
| `chmod go-w f`      | grupul și ceilalți nu-l mai pot schimba                           |
| `chmod a+r f`       | oricine îl poate citi                                             |
| `chmod u=rw,go= f`  | proprietarul citește și scrie, nimeni altcineva nu primește nimic |
| `chmod -R u+rw dir` | aceeași schimbare pentru folder și tot ce e în el                 |

Încearcă tabelul pe `plan.txt`, un fișier pe care oricine îl poate citi și schimba,
`-rw-rw-rw-`. Rulează `ls -l plan.txt` după fiecare `chmod` ca să vezi ce a făcut:

```playground
letters
```

```bash
chmod go-w plan.txt
```

```text
-rw-r--r-- 1 student student 17 Mar  2  2026 plan.txt
```

`w` a dispărut pentru grup și pentru ceilalți, iar proprietarul l-a păstrat. Apoi
`chmod u=rw,go= plan.txt` lasă `-rw-------`: `=` fără nimic după el ia toate drepturile.

Un fișier fără nicio permisiune, `----------`, tot poate fi schimbat de proprietarul lui cu
`chmod`: de aceea contează mai mult cine deține fișierul decât literele lui.

---

## Misiune: Camera HR

Mai devreme, `find` s-a plâns de `halvenor/hr`. Uită-te atent: folderul și fișierul din el
aparțin contului tău, pentru că le-a făcut jobul de backup al internului. Adminii doar
le-au luat toate drepturile.

Dă-ți înapoi drepturile de care ai nevoie, doar pentru contul tău, cu litere, și copiază
fișierul din `hr` în `~/.cache-sync/proof`.

**Rezultat așteptat**

`halvenor/hr` e `rwx` pentru proprietar și închis pentru toți ceilalți, iar fișierul din el
e copiat în `.cache-sync/proof`.
