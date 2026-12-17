„De câte ori apare fiecare nume?” e una dintre cele mai puse întrebări despre o listă.
**uniq** răspunde la ea, cu o capcană: vede doar repetările care stau **una lângă alta**.
Așa că aproape mereu vine după `sort`:

Încearcă în folderul de exercițiu de mai jos:

```playground
once
```

```bash
sort visits.txt | uniq
```

```text
Ana
Dan
Ion
```

Încearcă `uniq visits.txt` fără `sort`: nu pleacă nimic, pentru că niciun nume din
fișier nu stă chiar sub el însuși.

Fiecare nume o dată. Opțiunile:

| Opțiune | Face                                             |
| ------- | ------------------------------------------------ |
| `-c`    | pune în fața fiecărei linii de câte ori a apărut |
| `-d`    | doar liniile care au apărut de mai multe ori     |
| `-u`    | doar liniile care au apărut exact o dată         |

Pipeline-ul pe care orice utilizator de Linux îl știe pe de rost numără, apoi pune cel
mai mare număr deasupra:

```playground
count
```

```bash
sort visits.txt | uniq -c | sort -rn
```

```text
      5 Ana
      3 Ion
      1 Dan
```

`uniq -c` a numărat fiecare nume, iar `sort -rn` a pus cel mai mare număr deasupra.
Ana a venit de cinci ori.

---

## Misiune: Cine a fost luat cel mai des

`senders.txt` are câte un cod de client pe linie: o linie pentru fiecare plată care a
plecat de la acel client într-un cont HX. Salvează o numărătoare în
`~/.cache-sync/proof/senders-tally.txt`: fiecare client o dată, cu numărul plăților lui în
față, cei mai mulți primii.

**Rezultat așteptat**

`.cache-sync/proof/senders-tally.txt` are o linie pe client, cu un număr în față, de la
cele mai multe plăți la cele mai puține.
