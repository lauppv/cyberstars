```message
Lukas: Cineva a pus undeva în cod login-ul serverului nostru, deploy@cyberstars.example. Nu știu în ce fișier. Cine l-a adăugat și când?
```

`--grep` caută în mesaje. Ca să cauți chiar în **schimbări**, folosește `-S`:
păstrează commit-urile care au adăugat sau au șters textul pe care i-l dai, în orice
fișier.

```bash
git log -S "Learn to code"
```

```text
commit 33eed72...
Author: Maya Thompson <maya@example.com>
Date:   Mon Mar 2 11:15:00 2026 +0000

    Start the CyberStars site
```

Lumea îi spune **pickaxe** (târnăcop): sapă prin fiecare schimbare făcută vreodată.
Răspunde la întrebări ca „când a apărut rândul ăsta?” sau „când a dispărut funcția
asta?”, chiar și când nu știi unde să cauți.

Adaugă `-p` ca să vezi și schimbările fiecărui commit, deci și rândul în sine.

---

## Misiune: Cine a adăugat login-ul?

Găsește commit-ul care a adăugat `deploy@cyberstars.example` în cod, cu autorul și
data lui.

**Rezultat așteptat**

`git log` arată singurul commit care l-a adăugat, cu autorul și data lui.
