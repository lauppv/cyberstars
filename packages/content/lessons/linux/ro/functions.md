Când un script face aceiași câțiva pași în mai multe locuri, dă-le acelor pași un nume: o
**funcție**. O scrii o dată, sus, și o chemi ca pe orice comandă.

În folderul de exercițiu de mai jos, aceste linii sunt în `greet.sh`; rulează
`bash greet.sh`:

```playground
greet
```

```bash
greet() {
  echo "Hello, $1"
}

greet Ana
greet Dan
```

```text
Hello, Ana
Hello, Dan
```

Deschide `greet.sh` în panoul de fișiere, adaugă la final o linie `greet Ioana`, salvează
și rulează din nou: o a treia linie.

Într-o funcție, `$1`, `$2` și `$#` sunt argumentele funcției, nu ale scriptului.
`local nume=valoare` ține o variabilă în interiorul funcției, ca să nu schimbe una cu
același nume din afară.

O funcție se termină cu codul ultimei ei comenzi sau cu `return 1` ca să spună că a eșuat:
`return` e pentru o funcție ce e `exit` pentru un script.

O funcție trebuie scrisă înaintea liniei care o cheamă, pentru că bash citește scriptul de
sus.

---

## Misiune: E totul acolo?

Scrie `.cache-sync/tools/check-files.sh`, în jurul unei funcții numite `check_file` care
primește un nume de fișier și afișează:

- `MISSING nume` dacă nu există un astfel de fișier,
- `EMPTY nume` dacă există, dar e gol,
- `OK nume` altfel.

Scriptul cheamă `check_file` o dată pentru fiecare argument al lui, în ordine.

**Rezultat așteptat**

Pentru orice listă de nume, scriptul afișează o linie pe nume, `OK`, `EMPTY` sau
`MISSING`, iar munca lui e făcută de o funcție numită `check_file`.
