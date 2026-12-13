```message
Lukas: Cineva a pus undeva în cod login-ul serverului nostru, deploy@cyberstars.example. Nu știu în ce fișier. Cine l-a adăugat și când?
```

`--grep` caută în mesaje. Dar dacă mesajul nu pomenește ce cauți? Atunci caută chiar în
**schimbări**, cu `-S`. Păstrează commit-urile care au adăugat sau au șters textul pe
care îl dai, în orice fișier:

```bash
git log -S "Learn to code"
```

```text
commit 33eed72...
Author: Maya Thompson <maya@example.com>
Date:   Mon Mar 2 11:15:00 2026 +0000

    Start the CyberStars site
```

Aici Git a găsit commit-ul în care a apărut prima dată „Learn to code”: chiar primul
commit al Mayei.

Lumea îi spune lui `-S` **târnăcopul** (pickaxe), după unealta cu care sapă minerii:
sapă prin fiecare schimbare făcută vreodată. Răspunde la întrebări ca „când a apărut
rândul ăsta?” sau „când a dispărut funcția asta?”, chiar și când nu știi în ce fișier să
te uiți.

Adaugă `-p` ca să vezi și schimbările fiecărui commit, cu rândurile lor cu `-` și `+`,
așa că vezi chiar rândul. `p` vine de la „patch”, alt cuvânt pentru o schimbare.

---

## Misiune: Cine a adăugat login-ul?

Găsește commit-ul care a adăugat `deploy@cyberstars.example` în cod, cu autorul și
data lui.

**Rezultat așteptat**

`git log` arată singurul commit care l-a adăugat, cu autorul și data lui.
