Un fișier care călătorește poate ajunge stricat sau schimbat pe drum. O **sumă de
control** (checksum) e un număr lung calculat din fiecare octet al unui fișier: schimbi un
singur octet și numărul e complet altul. Doi oameni care primesc același număr au același
fișier.

Încearcă în folderul de exercițiu de mai jos:

```playground
sum
```

```bash
sha256sum report.pdf
```

```text
d3172505f1f62a5c94f5a58947cea465adcf29b6a9e1644a2e6a37d1df682d8f  report.pdf
```

64 de semne, apoi numele. Rulează din nou: același număr. Adaugă un caracter în fișier,
`echo x >> report.pdf`, și rulează încă o dată: un număr complet diferit.

Salvezi liniile într-un fișier, îl trimiți cu fișierele, iar cealaltă parte le verifică pe
toate cu `-c`:

În folderul de exercițiu de mai jos, `SHA256SUMS` a fost făcut deja, iar apoi s-a adăugat
o linie în `slides.pdf`. Rulează doar a doua linie, verificarea:

```playground
check
```

```bash
sha256sum *.pdf > SHA256SUMS
sha256sum -c SHA256SUMS
```

```text
report.pdf: OK
slides.pdf: FAILED
sha256sum: WARNING: 1 computed checksum did NOT match
```

`OK` înseamnă că fișierul e exact cel din care s-a făcut suma; `FAILED` înseamnă că nu e.
Descărcările Linux-ului însuși vin cu un astfel de fișier, din același motiv.
`cat SHA256SUMS` arată cele două linii pe care le-a citit verificarea.

---

## Misiune: Se poate avea încredere?

1. Backup-urile zilnice ale adminilor din `halvenor/backups/daily` vin cu un fișier
   `SHA256SUMS`. Verifică fiecare backup cu el.
2. Fă suma de control a lui `proof.tar.gz` și salveaz-o lângă el, în
   `~/.cache-sync/out/proof.tar.gz.sha256`, ca jurnalistul s-o poată verifica. Verific-o
   și tu o dată, din folderul `out`.

**Rezultat așteptat**

Rezultatul verificării backup-urilor zilnice e pe ecran, cu cel care pică, iar
`proof.tar.gz.sha256` conține linia cu suma de control a lui `proof.tar.gz`, care iese
`OK`.
