Adesea nu vrei liniile în sine, ci ceva despre ele: câte sunt, pe ce linie stau sau toate
liniile în afară de acestea. Câteva opțiuni răspund la asta.

| Opțiune | Face                                                                                  |
| ------- | ------------------------------------------------------------------------------------- |
| `-i`    | nu ține cont de literele mari și mici: `error`, `Error` și `ERROR` se potrivesc toate |
| `-c`    | afișează doar câte linii se potrivesc                                                 |
| `-n`    | pune numărul fiecărei linii în fața ei                                                |
| `-v`    | întoarce căutarea: liniile care **nu** se potrivesc                                   |
| `-w`    | doar cuvinte întregi: `port` nu mai găsește `report`                                  |

Folderul de exercițiu de mai jos are un log mic, `server.log`, cu 14 linii. Scrie întâi
`cat server.log` dacă vrei să-l vezi tot, apoi numără liniile care conțin `error`:

```playground
count
```

```bash
grep -c error server.log
```

```text
4
```

Doar un număr: patru linii conțin `error` scris cu litere mici. Una dintre ele este
`09:52 info terror.png uploaded`, pentru că `error` stă în interiorul cuvântului `terror`.
Încearcă `grep -wc error server.log`: cu `-w` linia asta nu mai contează și primești `3`.

```playground
numbers
```

```bash
grep -n "disk full" server.log
```

```text
11:09:44 error disk full
```

`11:` din față este numărul liniei: `disk full` e pe linia 11 din log. Ce urmează,
`09:44 error disk full`, este linia însăși.

Opțiunile se combină ca oricare altele: `grep -ic error server.log` numără liniile care
se potrivesc, oricum ar fi scrise literele.

```playground
combine
```

```bash
grep -ic error server.log
```

```text
6
```

Acum sunt șase, nu patru: `-i` ia și `Error`, și `ERROR`. Rulează
`grep -in error server.log` ca să vezi cele șase linii, fiecare cu numărul ei în față.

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
