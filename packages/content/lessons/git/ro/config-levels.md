```message
Maya: Commit-urile din proiectele tale personale arată acum adresa ta de CyberStars, you@cyberstars.example! Adresa aia e doar pentru repository-ul ăsta. În rest, ești you@example.com. Poți să rezolvi?
```

Îți amintești de `--global` din lecția despre `git config`? E unul din trei niveluri. Git
își citește setările din trei locuri, fiecare mai aproape de proiectul tău decât cel
dinainte:

| Nivel  | Opțiune               | Fișier           | Se aplică la                         |
| ------ | --------------------- | ---------------- | ------------------------------------ |
| system | `--system`            | `/etc/gitconfig` | fiecare utilizator al calculatorului |
| global | `--global`            | `~/.gitconfig`   | toate repository-urile tale          |
| local  | `--local` (sau nimic) | `.git/config`    | doar repository-ul ăsta              |

Când aceeași setare e în mai multe locuri, câștigă cea mai apropiată: local înaintea
lui global, global înaintea lui system. E ca regulile de acasă, de la școală și din
țară: aici contează regula cea mai precisă. Așa că îți setezi numele o dată, global, și
schimbi doar ce e diferit în singurul repository care are nevoie:

```bash
git config --local user.email work@example.com
```

Ca să vezi fiecare setare și fișierul din care vine:

```bash
git config --list --show-origin
```

Încearcă în locul de joacă, în repo-ul lui de exerciții. Iată primele rânduri, câte unul
din fiecare nivel:

```playground
practice
```

```text
file:/etc/gitconfig	safe.directory=*
file:/etc/gitconfig	init.defaultbranch=main
file:/etc/gitconfig	core.editor=true
file:/home/student/.gitconfig	user.name=You
file:/home/student/.gitconfig	user.email=you@example.com
file:/home/student/.gitconfig	pull.rebase=false
file:.git/config	core.repositoryformatversion=0
```

Iar ca să citești una: `git config user.email` o dă pe cea care câștigă aici, iar
`git config --global user.email` pe cea globală. În locul de joacă, după
`git config --local user.email work@example.com`, prima spune `work@example.com`, iar a
doua tot `you@example.com`.

---

## Misiune: Adresa echipei doar aici

Află unde e setat acum email-ul tău și repară: `you@cyberstars.example` doar în repository-ul ăsta, `you@example.com` în toate celelalte.

**Rezultat așteptat**

În repository-ul ăsta email-ul tău e `you@cyberstars.example`; în rest e `you@example.com`.
