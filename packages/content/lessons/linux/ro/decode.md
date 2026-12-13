Nu orice secret e încuiat. Unele sunt doar amestecate, ca să nu le citească o privire
rapidă. Două unelte desfac cele mai des întâlnite trucuri.

**tr** (translate) schimbă caractere cu altele, unul câte unul. Își citește intrarea, așa
că un fișier vine prin `<` sau printr-un pipe:

```bash
tr 'a-z' 'A-Z' < note.txt
```

transformă fiecare literă mică într-una mare. Primul set e înlocuit, literă cu literă, de
al doilea. `tr -d '0-9'` șterge în schimb fiecare cifră.

**ROT13** e un truc vechi: fiecare literă se mută cu 13 locuri în alfabet, așa că `a`
devine `n` și `n` devine `a`. Dacă îl faci de două ori, primești textul înapoi, ceea ce
face din `tr` și lacătul, și cheia:

```bash
echo 'Uryyb' | tr 'A-Za-z' 'N-ZA-Mn-za-m'
```

```text
Hello
```

**base64** scrie orice date ca litere, cifre, `+` și `/`, terminându-se adesea în `=`. Așa
duc emailurile poze și așa „ascund” oamenii parole în fișiere de configurare. Nu ascunde
nimic: `-d` îl decodează.

```bash
echo 'SGVsbG8=' | base64 -d
```

```text
Hello
```

Textul format doar din litere și cifre care se termină în `=` e foarte des base64.

---

## Misiune: Două bilețele

Două fișiere ciudate stau în folderul lui Owen Pryce, `ops/pryce`. Citește-le pe amândouă:

1. `note.txt` arată ca niște cuvinte fără sens: e ROT13.
2. `pin.txt` e o linie de litere și cifre care se termină în `=`.

**Rezultat așteptat**

Textul ambelor bilețele e pe ecran, decodat.
