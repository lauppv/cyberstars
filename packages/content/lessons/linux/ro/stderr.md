O comandă are două căi prin care afișează: **ieșirea standard** (standard output), pentru
răspunsul ei, și **eroarea standard** (standard error), pentru plângeri. Ambele ajung pe
ecran, așa că arată la fel, dar `>` o prinde doar pe prima:

Încearcă în folderul de exercițiu de mai jos:

```playground
errors
```

```bash
ls notes.txt ghost.txt > list.txt
```

```text
ls: cannot access 'ghost.txt': No such file or directory
```

`notes.txt` a ajuns în fișier; plângerea tot a venit pe ecran. `cat list.txt` afișează
doar `notes.txt`.

Fiecare cale are un număr: `1` e ieșirea, `2` erorile. `2>` trimite erorile undeva:

| Scris            | Face                                               |
| ---------------- | -------------------------------------------------- |
| `2> errors.txt`  | erorile într-un fișier                             |
| `2>> errors.txt` | erorile adăugate la un fișier                      |
| `2> /dev/null`   | erorile aruncate                                   |
| `> all.txt 2>&1` | ieșirea într-un fișier, iar erorile în același loc |

`/dev/null` e un fișier special care înghite tot ce i se scrie. Încearcă tabelul în
folderul de exercițiu: `ls notes.txt ghost.txt 2> /dev/null` afișează doar `notes.txt`,
iar după `ls notes.txt ghost.txt > all.txt 2>&1`, `cat all.txt` arată ambele linii.

Aruncă erorile doar când știi ce spun. Salvate, sunt adesea un indiciu.

---

## Misiune: Camerele încuiate

Rulează o căutare pentru fiecare fișier `.key` din folderele Halvenor. Unele foldere îți
sunt încuiate, iar `find` se plânge de fiecare. Păstrează ecranul pentru răspuns: doar
căile cheilor. Trimite plângerile în `~/.cache-sync/notes/locked.txt`: aceea e lista
camerelor de deschis mai târziu.

**Rezultat așteptat**

Ecranul arată doar căile fișierelor `.key` la care a ajuns `find`, iar
`.cache-sync/notes/locked.txt` conține plângerile despre folderele încuiate.
