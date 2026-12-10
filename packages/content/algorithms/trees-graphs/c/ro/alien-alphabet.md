O limbă extraterestră își scrie cuvintele cu literele englezești de la `a` la `z`, dar alfabetul ei le pune în altă ordine. Primești o listă de cuvinte sortate după regula extraterestră, ca într-un dicționar. Afișează literele care apar în cuvinte, de la prima din alfabetul extraterestru până la ultima, ca un singur cuvânt.

### Ce arată o listă sortată

Un dicționar compară două cuvinte literă cu literă, de la început. La primul loc unde diferă, cuvântul cu litera mai din față e primul. Dacă un cuvânt se termină înainte de orice diferență, el e începutul celuilalt cuvânt, iar cuvântul mai scurt e primul.

Așa că două cuvinte vecine în listă îți spun cel mult un lucru. La primul loc unde diferă, litera cuvântului de sus vine înaintea literei cuvântului de jos. Când cuvântul mai scurt e începutul celui mai lung, nu îți spun nimic despre litere, dar cuvântul mai scurt trebuie să fie cel de sus.

Poți vedea aceste reguli ca un graf orientat: câte un nod pentru fiecare literă și o muchie de la `x` la `y` pentru fiecare regulă „`x` vine înaintea lui `y`”. Se poate ca lista să nu spună unde stă fiecare literă. Când mai multe litere pot urma, ia-o pe cea care vine prima în alfabetul englezesc, ca să fie un singur răspuns corect. Dacă nicio ordine a literelor nu se potrivește cu lista, afișează `-1`. Asta se întâmplă când regulile se închid într-un cerc, sau când un cuvânt vine imediat înaintea unui cuvânt mai scurt care e începutul lui, ca `abc` imediat înaintea lui `ab`.

Partea ascunsă a programului citește deja lista în variabilele globale `n` și `cuvinte`, unde `cuvinte[i]` e cuvântul `i`, apoi afișează literele pe care `ordinea_literelor` le scrie în `ordine`, sau `-1` când întoarce 0. Tu scrii `ordinea_literelor`, care scrie literele în ordine în `ordine` și întoarce câte litere a scris, sau 0 când nicio ordine nu se potrivește.

### Date de intrare

- Linia 1: `n`, numărul de cuvinte, între 1 și 500.
- Următoarele `n` linii: cuvintele, toate diferite, fiecare cu 1 până la 20 de litere mici.

### Rezultat

Literele care apar în cuvinte, fiecare o singură dată, în ordinea extraterestră, sau `-1`.

### Exemple

```
Intrare:
4
bca
bcd
ab
ad

Ieșire:
bacd
```

`bca` și `bcd` diferă prima dată la `a` și `d`, deci `a` vine înaintea lui `d`. La fel, `bcd` și `ab` pun `b` înaintea lui `a`, iar `ab` și `ad` pun `b` înaintea lui `d`. Nimic nu spune unde stă `c`. La început `b` și `c` sunt libere, iar `b` e primul în engleză. Apoi `a` și `c` sunt libere, deci `a`. Apoi `c` vine înaintea lui `d`.

```
Intrare:
3
ca
ab
cb

Ieșire:
-1
```

`ca` înaintea lui `ab` pune `c` înaintea lui `a`, iar `ab` înaintea lui `cb` pune `a` înaintea lui `c`. Asta e un cerc.

```
Intrare:
2
abc
ab

Ieșire:
-1
```

`ab` e începutul lui `abc`, așa că în orice alfabet vine înaintea lui `abc`.
