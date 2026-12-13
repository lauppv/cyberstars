```message
Maya: E vineri după-amiază și clasamentul a pierdut un rând. Commit-ul lui Diego, "Speed up the leaderboard", e de vină și e deja pe server.
Maya: Înainte să-l repari: modificările tale de test din index.html trebuie să dispară, iar debug.log de la server tot apare. Fă ca Git să ignore definitiv fișierele de log.
Lukas: Scuze, eu sunt de vină: marți am făcut din greșeală commit la server.log. Git ar trebui să nu-l mai urmărească, dar am nevoie ca fișierul să rămână pe disc.
Maya: Și folderul tău tmp cu experimente poate să dispară. Logurile însă nu: Lukas le citește.
```

Acum ai o trusă întreagă de unelte pentru anulat. Iat-o:

| Comandă                                | Anulează                                             |
| -------------------------------------- | ---------------------------------------------------- |
| `git restore <file>`                   | schimbările tale dintr-un fișier, nu în staging      |
| `git restore --staged <file>`          | un fișier din zona de staging                        |
| `git restore --source <commit> <file>` | un fișier, înapoi la orice commit                    |
| `git rm --cached <file>`               | urmărirea, păstrând fișierul                         |
| `git clean -n` / `-fd`                 | arată / șterge fișierele pe care Git nu le urmărește |
| `git revert <commit>`                  | un commit împărțit, cu un commit nou                 |
| `git reset --soft <commit>`            | commit-urile tale, păstrându-le schimbările          |
| `git reset --hard <commit>`            | commit-urile tale și orice schimbare                 |

Iar `.gitignore` ține fișierele departe de ochii lui Git. O singură întrebare decide
mare parte din asta: **echipa îl are deja?** Dacă da, adaugă un commit care repară. Dacă
e doar al tău, îl poți rescrie.

---

## Misiune: Bug-ul de vineri

1. Aruncă schimbările tale din `index.html`.
2. Anulează commit-ul lui Diego, fără să schimbi istoricul pe care echipa îl are deja.
3. Fă ca Git să ignore toate fișierele de log și să nu mai urmărească `server.log`, dar
   păstrează fișierul. Apoi fă commit la asta.
4. Șterge folderul `tmp` cu tot ce e în el și păstrează fișierele de log pe disc.

**Rezultat așteptat**

Clasamentul are din nou cele trei rânduri în cele mai noi commit-uri ale tale, Git
ignoră `debug.log` și `server.log`, care sunt amândouă tot pe disc, `tmp` a dispărut,
iar `git status` spune că folderul de lucru e curat.
