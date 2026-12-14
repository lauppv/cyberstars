```message
Lukas: Cineva a pus undeva în cod login-ul serverului nostru, deploy@cyberstars.example. Nu știu în ce fișier. Cine l-a adăugat și când?
```

`--grep` caută în mesaje. Dar dacă mesajul nu pomenește ce cauți? Atunci caută chiar în
**schimbări**, cu `-S`. Păstrează commit-urile care au adăugat sau au șters textul pe
care îl dai, în orice fișier:

Încearcă în locul de joacă, pe repo-ul de exerciții:

```playground
history
```

```bash
git log -S "Try anything"
```

```text
commit d118989b1f8b9ead2f7da36aaf49c521b6f1164a
Author: Camille Laurent <camille@example.com>
Date:   Thu Feb 5 10:20:00 2026 +0000

    Say hello on the home page
```

Aici Git a găsit commit-ul în care „Try anything” a apărut prima dată pe pagina
principală, al Camillei. Mai târziu ea a schimbat rândul în „Try anything here, nothing
breaks.”, dar cuvintele „Try anything” au rămas, așa că `-S` nu arată commit-ul ăla:
caută schimbări în de câte ori apare textul. `git log -S "nothing breaks"` îl găsește
pe cel de mai târziu.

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
