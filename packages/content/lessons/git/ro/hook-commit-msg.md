```message
Lukas: Următorul hook: hooks/commit-msg deja refuză "wip" ca mesaj. Poți să-i mai adaugi o regulă? Un prim rând mai lung de 50 de caractere e refuzat, cu mesajul Subject over 50 characters. Fă-i commit, apoi fă commit la schimbarea din clasament ca să-l încerci.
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

Regula ta are nevoie de încă trei bucăți de bash:

| Bucata                      | Dă                                    |
| --------------------------- | ------------------------------------- |
| `subject=$(head -n 1 "$1")` | primul rând, într-o variabilă         |
| `${#subject}`               | lungimea lui, în caractere            |
| `[ "$n" -gt 50 ]`           | adevărat când `n` e mai mare decât 50 |

(`-gt` vine de la „greater than”, mai mare decât.) Adaugă regula ta la finalul lui
`hooks/commit-msg` din terminal: `echo '...' >> hooks/commit-msg` adaugă un rând, iar
regula încape pe un rând, cu `;` între comenzile ei, ca
`if [ ... ]; then echo "..."; exit 1; fi`. Ghilimelele simple lasă `$1` și `$subject`
așa cum sunt, ca hook-ul să le citească. `cat hooks/commit-msg` îți arată rezultatul.
Hook-urile sunt deja pornite aici, așa că următorul tău commit îl rulează:
pune întâi hook-ul însuși în commit, cu un mesaj scurt, iar regula își verifică propriul
commit.

---

## Misiune: O regulă pentru subiectele lungi

Adaugă în `hooks/commit-msg` o regulă care refuză un mesaj cu primul rând mai lung de
50 de caractere și afișează `Subject over 50 characters`, apoi fă-i commit. Apoi arată
că merge: încearcă să faci commit la schimbarea din `leaderboard.txt` cu un subiect de
peste 50 de caractere, iar apoi fă-i commit cu unul scurt.

**Rezultat așteptat**

Hook-ul tău a refuzat subiectul lung cu `Subject over 50 characters`, iar cel mai nou
commit are schimbarea din clasament, cu un subiect de cel mult 50 de caractere.
