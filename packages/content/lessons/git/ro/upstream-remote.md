```message
Maya: La proiectele mari nu poți da push pe serverul principal, așa că lucrezi pe propria ta copie a lui, un fork. Încercăm asta azi: al tău e în ~/server/you, iar folderul tău cyberstars vine din el.
Maya: Oliver și Sofia au dat push azi-dimineață pe serverul echipei. Adu-le munca în main-ul tău și dă push cu ea pe fork-ul tău.
```

Un repository poate avea mai multe remote-uri. Când lucrezi cu un fork, sunt două:

| Remote     | Unde                  | Tu                        |
| ---------- | --------------------- | ------------------------- |
| `origin`   | fork-ul tău           | aici dai push la munca ta |
| `upstream` | repository-ul echipei | doar dai fetch de aici    |

Clona ta știe doar de `origin`. Adaugă repository-ul echipei sub numele `upstream`, cu
**git remote add**:

```bash
git remote add upstream /home/student/server/cyberstars.git
git remote -v
```

Apoi dai fetch, iar branch-urile lui apar ca `upstream/main` și așa mai departe. Le
aduci cu un merge (sau un rebase), ca la `origin`:

```bash
git fetch upstream
git merge upstream/main
```

Și dai push pe fork-ul tău, ca de obicei. Pe GitHub și pe alte site-uri, „fork” și
„upstream” merg exact așa; site-ul doar ține ambele repository-uri pentru tine.

---

## Misiune: Fork-ul tău, la zi

Adaugă repository-ul echipei, `/home/student/server/cyberstars.git`, ca remote numit
`upstream`. Adu cel mai nou `main` al lui în branch-ul tău `main` și dă push cu `main`
al tău pe fork-ul tău.

**Rezultat așteptat**

`upstream` arată spre repository-ul echipei, iar branch-ul tău `main` și `main` de pe
fork-ul tău sunt la fel cu `main` al echipei.
