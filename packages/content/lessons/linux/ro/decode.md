Nu orice secret e încuiat. Unele sunt doar amestecate, ca să nu le citească o privire
rapidă. Două unelte desfac cele mai des întâlnite trucuri.

**tr** (translate) schimbă caractere cu altele, unul câte unul. Își citește intrarea, așa
că un fișier vine prin `<` sau printr-un pipe:

Încearcă în folderul de exercițiu de mai jos:

```playground
tr
```

```bash
tr 'a-z' 'A-Z' < note.txt
```

```text
MEET AT NOON, ROOM 12
```

transformă fiecare literă mică într-una mare. Primul set e înlocuit, literă cu literă, de
al doilea. `tr -d '0-9'` șterge în schimb fiecare cifră: încearcă, iar `room 12` își pierde
numărul.

**ROT13** e un truc vechi: fiecare literă se mută cu 13 locuri în alfabet, așa că `a`
devine `n` și `n` devine `a`. Dacă îl faci de două ori, primești textul înapoi, ceea ce
face din `tr` și lacătul, și cheia:

```playground
rot13
```

```bash
echo 'Uryyb' | tr 'A-Za-z' 'N-ZA-Mn-za-m'
```

```text
Hello
```

Rulează-l pe `Hello`, `echo 'Hello' | tr 'A-Za-z' 'N-ZA-Mn-za-m'`, și primești înapoi
`Uryyb`: aceeași linie încuie și descuie.

**base64** scrie orice date ca litere, cifre, `+` și `/`, terminându-se adesea în `=`. Așa
duc emailurile poze și așa „ascund” oamenii parole în fișiere de configurare. Nu ascunde
nimic: `-d` îl decodează.

```playground
base64
```

```bash
echo 'SGVsbG8=' | base64 -d
```

```text
Hello
```

Cinci litere ascunse în spatele a opt semne, iar o singură comandă le-a adus înapoi.

Textul format doar din litere și cifre care se termină în `=` e foarte des base64.

---

## Misiune: Două bilețele

Două fișiere ciudate stau în folderul lui Owen Pryce, `ops/pryce`. Citește-le pe amândouă:

1. `note.txt` arată ca niște cuvinte fără sens: e ROT13.
2. `pin.txt` e o linie de litere și cifre care se termină în `=`.

**Rezultat așteptat**

Textul ambelor bilețele e pe ecran, decodat.
