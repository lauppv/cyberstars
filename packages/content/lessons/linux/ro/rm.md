Fișierele temporare se adună: ciorne, copii, exporturi lăsate la jumătate. **rm**
(remove) le șterge:

Încearcă în folderul de exercițiu de mai jos. Scrie întâi `ls`, apoi:

```playground
one
```

```bash
rm draft.txt
```

`rm` nu afișează nimic. `ls` arată acum doar `final.txt`. Rulează din nou același
`rm draft.txt`: `rm: cannot remove 'draft.txt': No such file or directory`, pentru că
a dispărut.

Numește mai multe și le șterge pe toate:

```playground
several
```

```bash
rm a.txt b.txt old/c.txt
```

`ls` arată că au rămas `keep.txt` și `old`, iar `ls old` arată doar `d.txt`. Adaugă
`-v` ca să vezi ce pleacă: `rm -v` afișează o linie ca `removed 'a.txt'` pentru fiecare
fișier.

În terminal nu există coș de gunoi. Un fișier șters cu `rm` a dispărut și nimic de pe
mașină nu îl mai aduce înapoi. Așa că te uiți înainte să ștergi:

1. `ls` pe folder și citești numele.
2. Apoi `rm` exact pe acele fișiere.

Două opțiuni îl fac mai sigur:

| Opțiune | Face                                                                          |
| ------- | ----------------------------------------------------------------------------- |
| `-i`    | întreabă înainte de fiecare fișier; `y` îl șterge, orice altceva îl păstrează |
| `-v`    | spune fiecare fișier pe care îl șterge                                        |

`rm` refuză un folder; lecția următoare arată cum pleacă folderele.

---

## Misiune: Curăță resturile

Folderul tău are resturi de mai devreme: două ciorne în `notes` și o copie a listei de
treburi a adminilor în `proof`, de care nu mai ai nevoie.

Șterge aceste trei fișiere. Păstrează tot restul, inclusiv `todo.txt`-ul tău și
fișierele cache.

**Rezultat așteptat**

Cele două ciorne și copia listei de treburi au dispărut, iar restul folderului
`.cache-sync` e tot acolo.
