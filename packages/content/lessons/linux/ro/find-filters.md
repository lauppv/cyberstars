Ce fișiere s-au schimbat azi-noapte? Care sunt mari? Care dintre aceste nume sunt
foldere? `find` poate filtra după mult mai mult decât numele, iar filtrele se adună.

| Filtru                    | Păstrează                                                |
| ------------------------- | -------------------------------------------------------- |
| `-type f`, `-type d`      | fișiere, foldere                                         |
| `-size +1M`, `-size -10k` | mai mari de 1 MB, mai mici de 10 KB                      |
| `-mtime -2`               | schimbate în ultimele două zile                          |
| `-newermt '2026-03-01'`   | schimbate după acea dată și oră                          |
| `! -newermt '2026-03-02'` | `!` întoarce un filtru: **nu** au fost schimbate după ea |

Filtrele scrise unul după altul trebuie să fie toate adevărate:

În folderul de exercițiu de mai jos, `ls -l logs` arată patru loguri schimbate între
28 februarie și 2 martie. Apoi:

```playground
dates
```

```bash
find logs -type f -newermt '2026-03-01' ! -newermt '2026-03-02'
```

```text
logs/c.log
logs/b.log
```

`b.log` și `c.log` s-au schimbat pe 1 martie. `a.log` e din ziua dinainte, iar `d.log`
de la miezul nopții și jumătate pe 2 martie, așa că rămân amândouă pe dinafară.

Asta păstrează fișierele din `logs` schimbate pe 1 martie, de la miezul nopții la miezul
nopții. După dată poate urma o oră: `'2026-03-01 18:00'`.

`ls -l` arată ora ultimei schimbări a unui fișier, iar `touch -d` poate pune una: așa
verifici ce va găsi un filtru de dată.

---

## Misiune: Vinerea trecută, noaptea

Jobul de vineri a rulat în noaptea de 27 noiembrie 2026 și ceva de pe acest server s-a
schimbat odată cu el. Stai în folderul principal al Halvenor și listează fiecare fișier
schimbat pe 27 noiembrie, de la miezul nopții la miezul nopții.

**Rezultat așteptat**

Pe ecran sunt căile exact ale fișierelor schimbate pe 27 noiembrie 2026.
