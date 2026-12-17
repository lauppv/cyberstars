Scripturile cad în feluri tăcute: un nume cu un spațiu se rupe în două, un folder care nu
există e „folosit” oricum, iar scriptul merge mai departe și afișează că totul a mers
bine. Câteva obiceiuri prind asta.

**Privește-l cum rulează.** `bash -x script.sh` afișează fiecare linie, cu variabilele
completate, înainte s-o ruleze, marcată cu `+`. Vezi exact unde a greșit.

**Pune fiecare variabilă între ghilimele.** `cp $f $2` se strică la `my notes.txt`;
`cp "$f" "$2"` nu. Cele mai multe greșeli din scripturi sunt o pereche de ghilimele care
lipsește.

Vezi ambele obiceiuri în folderul de exercițiu de mai jos. `show.sh` își pune primul
argument în `name`, apoi rulează `cat $name`, fără ghilimele:

```playground
watch
```

```bash
bash -x show.sh "my notes.txt"
```

```text
+ name='my notes.txt'
+ echo 'Showing my notes.txt'
Showing my notes.txt
+ cat my notes.txt
cat: my: No such file or directory
cat: notes.txt: No such file or directory
```

Liniile cu `+` arată fiecare linie așa cum a rulat-o bash: `name` ține tot numele, dar
linia cu `cat` a primit două cuvinte, `my` și `notes.txt`. Deschide `show.sh` în panoul de
fișiere, scrie `cat "$name"`, salvează și rulează din nou: notița e afișată.

**Verifică înainte să acționezi.** Un `if [ ! -d "$1" ]` sus, cu un mesaj clar și `exit 1`,
e mai bun decât o duzină de erori mai jos.

**Oprește-te la prima eroare.** Aproape de începutul unui script:

| Linie             | Face scriptul                                                       |
| ----------------- | ------------------------------------------------------------------- |
| `set -e`          | să se oprească imediat ce o comandă eșuează                         |
| `set -u`          | să se oprească atunci când citește o variabilă care n-a fost setată |
| `set -o pipefail` | să socotească un pipeline eșuat dacă oricare parte a lui a eșuat    |

Sunt scrise des împreună: `set -euo pipefail`.

---

## Misiune: Repară copiatorul

`.cache-sync/tools/copy-all.sh` a fost scris în grabă. Copiază fiecare fișier dintr-un
folder (primul argument) în altul (al doilea) și afișează `copied N files`. Rulează-l pe
foldere cu spații în nume sau pe un folder care nu există și uită-te cum greșește.

Repară-l astfel încât:

- să meargă pe foldere și fișiere ale căror nume conțin spații;
- primind ca prim argument ceva ce nu e folder, să afișeze `No such folder: ` și ce a
  primit, să nu copieze nimic și să se termine cu codul 1.

**Rezultat așteptat**

Copiatorul copiază fiecare fișier și le numără corect, cu sau fără spații, și refuză un
folder care nu există cu `No such folder: <nume>` și codul 1.
