```message
Maya: Încă ceva înainte de următorul tău commit. Luna trecută cineva a scris "stuff" și "fix" ca mesaje și nimeni n-a mai știut ce s-a schimbat. Te rog, ține-le pe ale noastre ușor de citit.
```

Un mesaj de commit e o notiță pentru echipă, și pentru tine peste șase luni, când n-o
să-ți mai amintești de ce ai schimbat ceva. `git log --oneline` arată doar primul lui
rând, numit **subiect**. Așa că subiectul trebuie să spună singur ce face commit-ul.

Echipele din toată lumea urmează aceleași câteva reguli pentru el:

| Regulă                                 | Bine                                | Nu așa                                                                     |
| -------------------------------------- | ----------------------------------- | -------------------------------------------------------------------------- |
| spune ce face commit-ul, ca o comandă  | `Add the about page`                | `Added the about page`, `Adding stuff`                                     |
| începe cu literă mare                  | `Fix the footer link`               | `fix the footer link`                                                      |
| ține-l scurt: cel mult 50 de caractere | `Sort the leaderboard by score`     | `Sort the leaderboard so that the players with the most points come first` |
| fără punct la final                    | `Make the title bigger`             | `Make the title bigger.`                                                   |
| o schimbare, un commit                 | două commit-uri, unul per schimbare | `Fix footer and add margaret`                                              |

„Ca o comandă” sună ciudat la început. Iată un truc: subiectul trebuie să termine
propoziția în engleză _If applied, this commit will..._ („Dacă e aplicat, commit-ul ăsta
va...”). "If applied, this commit will _Add the about page_" merge. "If applied, this
commit will _Added the about page_" nu merge. Așa că scrie `Add`, `Fix`, `Remove`,
`Make`, niciodată `Added` sau `Adding`.

Uneori un rând nu ajunge ca să explici de ce ai făcut o schimbare. Atunci lasă un rând
gol după subiect și scrie cât ai nevoie. Partea asta mai lungă se numește **corpul**
mesajului. Cu `git commit -m`, un al doilea `-m` dă corpul:

```bash
git commit -m "Sort the scores by points" -m "Alex has more points than Sam now."
```

Încearcă în locul de joacă. O schimbare din `scores.txt` așteaptă deja în zona de
staging a repo-ului de exerciții. Fă commit-ul cu un subiect și un corp, apoi uită-te la
el cu `git log -1`, care arată doar cel mai nou commit:

```playground
scores-staged
```

```text
commit 5783d623089cee21828fd8d81fcf7d1fb0c7c643
Author: You <you@example.com>
Date:   Mon Dec 14 07:36:25 2026 +0000

    Sort the scores by points

    Alex has more points than Sam now.
```

Întâi vine subiectul, apoi rândul gol, apoi corpul. Id-ul și data ta sunt altele, pentru
că ai făcut commit-ul în alt moment. `git log --oneline` ar arăta doar subiectul.

---

## Misiune: Două commit-uri clare

Ai două schimbări fără legătură între ele: un stil pentru footer în `style.css` și un
jucător nou în `leaderboard.txt`. Fă-le în două commit-uri, unul pentru fiecare
fișier, fiecare cu un mesaj care respectă regulile de mai sus.

**Rezultat așteptat**

Două commit-uri noi, fiecare schimbă un singur fișier, cu subiecte care spun ce fac,
ca o comandă, din mai mult de un cuvânt, încep cu literă mare, au cel mult 50 de
caractere și nu au punct la final.
