```message
Lukas: Următorul hook: hooks/commit-msg deja refuză "wip" ca mesaj. Poți să-i mai adaugi o regulă? Un prim rând mai lung de 50 de caractere e refuzat, cu mesajul Subject over 50 characters. Fă-i commit, apoi fă commit la schimbarea din clasament ca să-l încerci.
```

`commit-msg` rulează după ce mesajul e scris, înainte să se facă commit-ul. Git îi dă
un argument, `$1`: calea unui fișier care conține mesajul. Regula lui Lukas îi citește
primul rând:

```bash
#!/bin/bash
# Lukas: refuses a commit whose message is "wip"
# $1 is the file that holds the message
if [ "$(head -n 1 "$1")" = "wip" ]; then
  echo "Please describe the change, not wip"
  exit 1
fi
```

Bucățile de care ai nevoie pentru o regulă de lungime, în bash:

| Bucată                      | Îți dă                              |
| --------------------------- | ----------------------------------- |
| `subject=$(head -n 1 "$1")` | primul rând, într-o variabilă       |
| `${#subject}`               | lungimea lui, în caractere          |
| `[ "$n" -gt 50 ]`           | adevărat când `n` e mai mare ca 50  |

Modifică `hooks/commit-msg` în panoul de fișiere. Hook-urile sunt deja pornite aici,
așa că următorul tău commit îl rulează: fă mai întâi commit la hook, cu un mesaj
scurt, și regula își verifică propriul commit.

---

## Misiune: O regulă pentru subiectele lungi

Adaugă în `hooks/commit-msg` o regulă care refuză un mesaj cu primul rând mai lung de
50 de caractere și afișează `Subject over 50 characters`, apoi fă-i commit. Apoi arată
că merge: încearcă să faci commit la schimbarea din `leaderboard.txt` cu un subiect de
peste 50 de caractere, iar apoi fă-i commit cu unul scurt.

**Rezultat așteptat**

Hook-ul tău a refuzat subiectul lung cu `Subject over 50 characters`, iar cel mai nou
commit are schimbarea din clasament, cu un subiect de cel mult 50 de caractere.
