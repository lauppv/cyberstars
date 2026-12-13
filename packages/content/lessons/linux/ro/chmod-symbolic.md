Proprietarul unui fișier îi poate schimba permisiunile, oricare ar fi ele acum. **chmod**
(change mode) face asta, iar cel mai ușor mod de a scrie schimbarea e cu litere:

```bash
chmod u+x build.sh
```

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
