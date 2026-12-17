Tot ce afișează o comandă ajunge pe ecran, iar ecranul uită. `>` trimite rezultatul
într-un fișier:

Încearcă în folderul de exercițiu de mai jos:

```playground
save
```

```bash
ls photos > list.txt
```

Pe ecran nu apare nimic; `list.txt` conține acum ce ar fi afișat `ls`. Uită-te cu
`cat list.txt`:

```text
beach.jpg
mountains.jpg
```

Scrie și `ls`: `list.txt` e nou, lângă `photos`.

Merge cu orice comandă care afișează ceva: `grep`, `head`, `find`, `echo`.

```playground
echo
```

```bash
echo "checked on Monday" > note.txt
```

`cat note.txt` afișează `checked on Monday`. Acum rulează
`echo "checked on Tuesday" > note.txt` și iar `cat note.txt`: a rămas doar marțea.

Două lucruri de știut:

- Dacă fișierul nu există, `>` îl creează. Folderul în care ajunge trebuie să existe.
- Dacă fișierul există, `>` **îl golește întâi**, fără să întrebe. Ce conținea s-a dus.
  Lecția următoare arată cum adaugi la un fișier.

Spațiile din jurul lui `>` sunt opționale: merge și `ls>list.txt`, dar se citește mai
greu.

---

## Misiune: Păstrează

Registrul de transferuri al Halvenor pe noiembrie, `transfers.log`, are 320 de transferuri.
Cele care contează merg într-un cont HX. Salvează fiecare linie care conține `HX-` în
`~/.cache-sync/proof/hx-moves.txt`, direct din registru.

**Rezultat așteptat**

`.cache-sync/proof/hx-moves.txt` conține fiecare linie HX din registrul pe noiembrie, în
ordinea din registru, și nimic altceva.
