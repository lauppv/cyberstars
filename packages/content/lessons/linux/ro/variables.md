O valoare scrisă o dată în capul unui script și folosită de zece ori mai jos poate fi
schimbată într-un singur loc. La asta folosește o **variabilă**: un nume care ține o
valoare.

Îi dai o valoare cu `=`, **fără spații** în jur:

```bash
folder=reports
```

și o citești cu `$` în fața numelui:

Încearcă pe amândouă în terminalul de exercițiu de mai jos: întâi `folder=reports`, apoi:

```playground
var
```

```bash
echo "Looking in $folder"
ls "$folder"
```

```text
Looking in reports
february.txt
january.txt
```

Terminalul ține minte `folder` de la o linie la alta. `ls` listează fișierele folderului
în ordinea numelor. Încearcă `folder = reports`, cu spații: `folder: command not found`.

Câteva reguli:

- `folder = reports`, cu spații, nu merge: bash îl citește ca pe o comandă numită
  `folder`.
- Numele sunt litere, cifre și `_` și nu încep cu o cifră. Literele mici sunt obiceiul
  pentru variabilele tale.
- Pune `$folder` între ghilimele duble: `"$folder"`. Dacă valoarea are vreodată un
  spațiu, rămâne un singur cuvânt. Ghilimelele simple afișează `$folder` așa cum e, fără
  valoarea lui.
- Când după nume urmează litere, acoladele arată unde se termină: `"${folder}_old"`.

O variabilă setată într-un script trăiește doar cât rulează scriptul.

---

## Misiune: Scris o singură dată

Scrie `.cache-sync/tools/peek.sh`. Rulat într-un folder, afișează o linie de titlu
`== access.log`, apoi prima linie din `access.log`, apoi ultima lui linie.

Numele logului e scris o singură dată în script, într-o variabilă, iar toate celelalte
locuri folosesc variabila.

**Rezultat așteptat**

În orice folder cu un `access.log`, scriptul afișează `== access.log`, apoi prima linie a
acelui log, apoi ultima. Numele `access.log` apare o singură dată în script.
