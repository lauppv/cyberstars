```message
Maya: file1 nu mai scrie "for free"! Cine l-a scos și când? Apoi pune-l la loc, te rog, fără să pierzi nimic altceva din rândul ăla.
```

`--grep` caută în mesaje. Dar dacă mesajul nu pomenește ce cauți? Atunci caută chiar în
**schimbări**, cu `-S`. Păstrează commit-urile care au adăugat sau au șters textul pe
care îl dai, în orice fișier:

Încearcă în locul de joacă, pe repo-ul de exerciții:

```playground
history
```

```bash
git log -S "bread"
```

```text
commit f988d9836edd01bbc65d3726f12044c376a98886
Author: Camille Laurent <camille@example.com>
Date:   Thu Feb 5 10:20:00 2026 +0000

    Change note1
```

Aici Git a găsit commit-ul în care „bread” a apărut prima dată în `note1`, al Camillei.
Mai târziu ea a schimbat rândul în „buy milk, bread and eggs”, dar cuvântul „bread” a
rămas, așa că `-S` nu arată commit-ul ăla: caută schimbări în de câte ori apare
textul. `git log -S "eggs"` îl găsește pe cel de mai târziu.

Lumea îi spune lui `-S` **târnăcopul** (pickaxe), după unealta cu care sapă minerii:
sapă prin fiecare schimbare făcută vreodată. Răspunde la întrebări ca „când a apărut
rândul ăsta?” sau „când a dispărut funcția asta?”, chiar și când nu știi în ce fișier să
te uiți.

Adaugă `-p` ca să vezi și schimbările fiecărui commit, cu rândurile lor cu `-` și `+`,
așa că vezi chiar rândul. `p` vine de la „patch”, alt cuvânt pentru o schimbare.

---

## Misiune: Unde a dispărut "for free"?

Găsește commit-ul care a scos `for free` din `file1`. Pune cuvintele exact unde erau, păstrează restul rândului și fă commit.

**Rezultat așteptat**

Commit-ul tău nou îi dă lui `file1` înapoi `for free`, în același loc, și nu schimbă nimic altceva.
