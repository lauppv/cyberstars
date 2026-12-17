O unealtă care merge pe un singur fișier e o notiță. O unealtă care merge pe orice
fișier îi dai e o unealtă. Ce scrii după numele unui script ajunge la el ca
**argumente**:

```bash
bash greet.sh Ana Mihai
```

În script, ele sunt numerotate:

| Nume            | Ține                                       |
| --------------- | ------------------------------------------ |
| `$1`, `$2`, ... | primul argument, al doilea, ...            |
| `$#`            | câte argumente sunt                        |
| `$@`            | toate, fiecare separat când e scris `"$@"` |
| `$0`            | numele scriptului însuși                   |

Așa că `greet.sh` ar putea fi:

```bash
echo "Hello, $1"
echo "and hello, $2"
echo "($# names)"
```

Încearcă în folderul de exercițiu de mai jos, unde `greet.sh` are acele trei linii:

```playground
greet
```

```bash
bash greet.sh Ana Mihai
```

```text
Hello, Ana
and hello, Mihai
(2 names)
```

Acum dă-i un singur nume, `bash greet.sh Ana`: a doua linie spune `and hello, ` fără
nimic după, iar ultima spune `(1 names)`.

Un argument care nu a fost dat e gol, nu o eroare. Pune-le între ghilimele, cum faci cu
orice variabilă: `"$1"`.

Un început des întâlnit e să dai unui argument un nume al lui în capul scriptului:
`log="$1"`. Restul scriptului se citește apoi ca versiunea de dinainte, care folosea o
valoare fixă.

---

## Misiune: Orice log

`peek.sh` din lecția trecută citește mereu `access.log`. Schimbă-l ca să meargă pe logul
primit ca prim argument: `bash peek.sh mail.log` afișează `== mail.log`, apoi prima și
ultima linie din `mail.log`.

**Rezultat așteptat**

Primind numele oricărui log, scriptul afișează `== ` și acel nume, apoi prima linie a
logului și pe ultima.
