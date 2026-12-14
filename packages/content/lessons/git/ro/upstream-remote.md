```message
Maya: La proiectele mari nu poți da push pe serverul principal, așa că lucrezi pe propria ta copie a lui, un fork. Încercăm asta azi: al tău e în ~/server/you, iar folderul tău cyberstars vine din el.
Maya: Oliver și Sofia au dat push azi-dimineață pe serverul echipei. Adu-le munca în main-ul tău și dă push cu ea pe fork-ul tău.
```

Un repository poate avea mai multe remote-uri. Proiectele mari, deschise tuturor,
folosesc asta: nu poți face push pe serverul lor, așa că lucrezi pe o copie a ta pe
server, numită **fork**. Atunci sunt două remote-uri:

| Remote     | Unde                  | Tu                        |
| ---------- | --------------------- | ------------------------- |
| `origin`   | fork-ul tău           | aici îți trimiți munca    |
| `upstream` | repository-ul echipei | doar iei de acolo (fetch) |

„Upstream” înseamnă în susul râului, de unde vine apa: proiectul original.

Clona ta știe doar de `origin`. Adaugă repository-ul echipei sub numele `upstream`, cu
**git remote add**. Încearcă în locul de joacă: acolo, `~/server/my-practice.git` e
fork-ul tău al repo-ului de exerciții, `~/server/practice.git`, iar copia ta a fost
clonată din fork:

```bash
git remote add upstream /home/student/server/practice.git
git remote -v
```

```playground
fork
```

```text
origin	/home/student/server/my-practice.git (fetch)
origin	/home/student/server/my-practice.git (push)
upstream	/home/student/server/practice.git (fetch)
upstream	/home/student/server/practice.git (push)
```

Apoi dă-i fetch, iar branch-urile lui apar ca `upstream/main` și așa mai departe. Să le
aduci la tine e un merge (sau un rebase), ca la `origin`:

```bash
git fetch upstream
git merge upstream/main
```

În locul de joacă, Oliver a făcut push la o lecție despre liste în repo-ul de exerciții
după ce a fost făcut fork-ul, așa că merge-ul o aduce ca fast-forward.

Iar push-ul îl faci în fork-ul tău, ca de obicei. Pe GitHub și alte site-uri, „fork” și
„upstream” merg exact așa: site-ul doar ține ambele repository-uri pentru tine.

---

## Misiune: Fork-ul tău, la zi

Adaugă repository-ul echipei, `/home/student/server/cyberstars.git`, ca remote numit
`upstream`. Adu cel mai nou `main` al lui în branch-ul tău `main` și dă push cu `main`
al tău pe fork-ul tău.

**Rezultat așteptat**

`upstream` arată spre repository-ul echipei, iar branch-ul tău `main` și `main` de pe
fork-ul tău sunt la fel cu `main` al echipei.
