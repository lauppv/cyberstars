Aproape orice treabă începe cu mersul în folderul potrivit. **cd** (change directory)
mută terminalul în alt folder, care devine folderul de lucru.

Încearcă în terminalul de exercițiu de mai jos, care pornește din folderul tău acasă:

```playground
move
```

```bash
cd projects
pwd
```

```text
/home/student/projects
```

`cd` n-a afișat nimic; `pwd` arată că acum ești în `projects`. Scrie `ls` ca să vezi ce
e în el, apoi încearcă numele scurte de mai jos și `pwd` după fiecare.

Câteva locuri au nume scurte:

| Comandă         | Te duce                                    |
| --------------- | ------------------------------------------ |
| `cd ..`         | în folderul de deasupra celui în care ești |
| `cd` sau `cd ~` | în folderul tău acasă                      |
| `cd -`          | în folderul în care erai înainte           |

Poți coborî mai multe niveluri deodată cu o cale: `cd projects/blog/drafts`. Și poți
urca și coborî dintr-o mișcare: `cd ../photos` urcă un nivel, apoi intră în `photos`.

Când `cd` reușește, nu afișează nimic. Când folderul nu există, îți spune: încearcă
`cd fotos`, iar răspunsul se termină cu `cd: fotos: No such file or directory`.

Un obicei bun pe o mașină pe care nu o cunoști: `ls` ca să vezi ce e acolo, `cd` în
folderul dorit, apoi iar `ls`.

---

## Misiune: Uneltele adminilor

Adminii își țin uneltele într-un folder undeva sub `halvenor`. Găsește acel folder,
câte un nivel pe rând, și stai în el.

**Rezultat așteptat**

Stai în folderul care conține uneltele adminilor.
