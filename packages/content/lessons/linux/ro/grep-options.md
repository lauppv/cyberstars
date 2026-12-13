Adesea nu vrei liniile în sine, ci ceva despre ele: câte sunt, pe ce linie stau sau toate
liniile în afară de acestea. Câteva opțiuni răspund la asta.

| Opțiune | Face                                                                                  |
| ------- | ------------------------------------------------------------------------------------- |
| `-i`    | nu ține cont de literele mari și mici: `error`, `Error` și `ERROR` se potrivesc toate |
| `-c`    | afișează doar câte linii se potrivesc                                                 |
| `-n`    | pune numărul fiecărei linii în fața ei                                                |
| `-v`    | întoarce căutarea: liniile care **nu** se potrivesc                                   |
| `-w`    | doar cuvinte întregi: `port` nu mai găsește `report`                                  |

```bash
grep -c error server.log
```

```text
14
```

```bash
grep -n "disk full" server.log
```

```text
212:10:02 error disk full
```

Opțiunile se combină ca oricare altele: `grep -ic error server.log` numără liniile care
se potrivesc, oricum ar fi scrise literele.

---

## Misiune: Cine a bătut la ușă

Logul de autentificare al Halvenor, `auth.log`, are 1.200 de linii. Răspunde cu el la
două întrebări:

1. Câte linii raportează o autentificare eșuată (failed)? Logul o scrie în mai multe
   feluri: cu litere mari, fără, la începutul unui cuvânt sau la mijloc.
2. Pe ce linii apare șefa IT, utilizatoarea `mkessler`? Arată acele linii cu numerele
   lor.

**Rezultat așteptat**

Numărul liniilor cu autentificări eșuate e pe ecran, un număr singur, și la fel liniile
lui `mkessler`, fiecare cu numărul ei de linie în față.
