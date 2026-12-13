```message
Maya: Pentru commit-urile CyberStars, te rog să folosești adresa de echipă, you@cyberstars.example. Dar doar în repository-ul ăsta: celelalte proiecte ale tale să rămână cu adresa ta.
```

Git își citește setările din trei locuri, fiecare mai precis decât cel dinainte:

| Nivel  | Opțiune                    | Fișier           | Se aplică la                     |
| ------ | -------------------------- | ---------------- | -------------------------------- |
| system | `--system`                 | `/etc/gitconfig` | toți utilizatorii calculatorului |
| global | `--global`                 | `~/.gitconfig`   | toate repository-urile tale      |
| local  | `--local` (sau fără nimic) | `.git/config`    | doar repository-ul ăsta          |

Când o setare e în mai multe locuri, câștigă cea mai precisă: local înaintea lui
global, global înaintea lui system. Așa că îți setezi numele o singură dată, global, și
schimbi doar ce e diferit în repository-ul care are nevoie:

```bash
git config --local user.email work@example.com
```

Ca să vezi fiecare setare și fișierul din care vine:

```bash
git config --list --show-origin
```

Iar ca să citești una: `git config user.email` îți dă valoarea care câștigă aici,
`git config --global user.email` pe cea globală.

---

## Misiune: O adresă de echipă, doar aici

Fă în așa fel încât commit-urile tale din repository-ul ăsta să folosească emailul
`you@cyberstars.example`, iar toate celelalte repository-uri să rămână cu
`you@example.com`.

**Rezultat așteptat**

În repository-ul ăsta, emailul tău e `you@cyberstars.example`; emailul tău global e tot
`you@example.com`.
