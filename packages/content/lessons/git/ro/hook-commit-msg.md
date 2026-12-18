```message
Lukas: Am adăugat o regulă în hooks/commit-msg: un prim rând mai lung de 50 de caractere e refuzat. Dar ultimul tău commit a trecut cu un subiect lung. Poți să afli de ce și să-l repari?
```

Hook-ul `commit-msg` rulează după ce mesajul e scris, chiar înainte să se facă
commit-ul. Git îi dă un argument, `$1`: calea unui fișier care conține mesajul. Regula
lui Lukas citește primul rând din fișierul ăsta:

```bash
#!/bin/bash
# Lukas: refuses a commit whose message is "wip"
# $1 is the file that holds the message
if [ "$(head -n 1 "$1")" = "wip" ]; then
  echo "Please describe the change, not wip"
  exit 1
fi
```

`head -n 1 "$1"` afișează primul rând al fișierului cu mesajul, iar `$( ... )` pune ce
afișează în comparație. Dacă primul rând e exact `wip`, hook-ul refuză commit-ul.

Încearcă în locul de joacă un hook ca al lui Lukas. Repo-ul lui de exerciții are un
`hooks/commit-msg` care refuză mesajul `fix`, iar hook-urile sunt pornite. `scores.txt`
are o schimbare: rulează `git commit -am fix`, iar hook-ul răspunde
`Say what you fixed, please` și oprește commit-ul. `git commit -am "Add kim to the scores"`
trece.

```playground
fix-hook
```

Regula nouă a lui Lukas stă în același fișier, sub prima. Nu trebuie să scrii reguli ca
ea, doar să le citești:

```bash
# Lukas: refuses a first line over 50 characters
subject=$(head -n 1 "$1")
if [ "${#subject}" -gt 50 ]; then
  echo "Subject over 50 characters"
  exit 1
fi
```

| Bucata                      | Dă                                    |
| --------------------------- | ------------------------------------- |
| `subject=$(head -n 1 "$1")` | primul rând, într-o variabilă         |
| `${#subject}`               | lungimea lui, în caractere            |
| `[ "$n" -gt 50 ]`           | adevărat când `n` e mai mare decât 50 |

(`-gt` vine de la „greater than”, mai mare decât.) Dacă primul rând are mai mult de 50 de
caractere, hook-ul afișează mesajul lui și refuză commit-ul.

---

## Misiune: Regula care n-a rulat

Află de ce hook-ul nu ți-a oprit ultimul commit, pornește-l și dă-i commit-ului ăluia un
subiect de cel mult 50 de caractere, fără să adaugi un commit nou.

**Rezultat așteptat**

Hook-urile echipei sunt pornite, iar ultimul tău commit își păstrează schimbarea din
clasament, acum cu un subiect de cel mult 50 de caractere, direct peste al lui Lukas.
