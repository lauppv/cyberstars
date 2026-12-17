Uneori îți trebuie răspunsul unei comenzi în interiorul alteia: un număr într-o
propoziție, o dată într-un nume de fișier. `$( )` rulează comanda din interior și pune în
locul ei ce a afișat aceasta:

Încearcă în terminalul de exercițiu de mai jos:

```playground
date
```

```bash
echo "Today is $(date +%A)"
```

```text
Today is Monday
```

Răspunsul tău spune numele zilei în care îl rulezi. `date +%A` a afișat ziua, iar
`$( )` a pus-o în propoziție.

Merge oriunde merge o valoare, și într-o variabilă:

```playground
count
```

```bash
files=$(ls | wc -l)
echo "There are $files files here"
```

```text
There are 3 files here
```

`ls | wc -l` a numărat trei nume, iar `files` a păstrat numărul.

La un număr de linii vrei adesea doar numărul. `wc -l notes.txt` afișează numărul și apoi
numele; `wc -l < notes.txt` îi dă fișierul lui `wc` prin `<`, așa că `wc` nu îi știe
numele și afișează doar numărul. Partea Pipe-uri și redirecționări explică `<`; aici e
destul să știi trucul:

```playground
lines
```

```bash
echo "notes.txt has $(wc -l < notes.txt) lines"
```

```text
notes.txt has 42 lines
```

`wc -l notes.txt` singur afișează `42 notes.txt`: numărul și numele.

Capătul de linie pe care îl prinde `$( )` e scos, așa că răspunsul încape în mijlocul unei
propoziții.

---

## Misiune: Numără singur

Scrie `.cache-sync/tools/count.sh`. Primind numele unui log ca prim argument, afișează o
linie: numele logului, apoi `has`, apoi câte linii are, apoi `lines`. De exemplu:
`mail.log has 7 lines`.

**Rezultat așteptat**

Pentru orice log primit, scriptul afișează o linie, `<nume> has <număr> lines`, cu
numărul numărat de el.
