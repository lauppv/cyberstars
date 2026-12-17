O comandă lungă pe care o scrii în fiecare zi merită un nume scurt. **alias** îi dă unul:

Încearcă în folderul de exercițiu de mai jos:

```playground
alias
```

```bash
alias ll='ls -l'
```

Acum `ll` rulează `ls -l`, iar orice scrii după el e adăugat: `ll photos` rulează
`ls -l photos`:

```text
total 4
-rw-r--r-- 1 student student 4 Mar  2  2026 beach.jpg
```

Încearcă tabelul pe el: `type ll` spune ``ll is aliased to `ls -l'``, iar după `unalias ll`,
`ll`e din nou`command not found`.

| Comandă      | Face                                                           |
| ------------ | -------------------------------------------------------------- |
| `alias`      | listează fiecare alias                                         |
| `alias ll`   | arată ce înseamnă `ll`                                         |
| `unalias ll` | îl șterge                                                      |
| `type ll`    | spune dacă un nume e un alias, un program sau o parte din bash |

Pune comanda între ghilimele simple, ca să fie păstrată cum ai scris-o. Fără spații în
jurul lui `=`, ca la variabile.

Un alias ține până se închide terminalul. Cele pe care le vrei în fiecare zi merg în
`~/.bashrc`, câte o linie `alias` fiecare.

---

## Misiune: Cele mai noi primele

Când deschizi folderul cazului, vrei mereu să vezi fișierele de la cel mai nou. Fă un alias
`lt` care listează doar numele, cu fișierul schimbat cel mai recent sus. Apoi folosește-l în
`~/.cache-sync/proof`.

**Rezultat așteptat**

Alias-ul `lt` listează numele din folderul în care e rulat, de la cel mai nou, iar tu l-ai rulat în
`.cache-sync/proof`.
