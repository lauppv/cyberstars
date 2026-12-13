Un fișier care călătorește poate ajunge stricat sau schimbat pe drum. O **sumă de
control** (checksum) e un număr lung calculat din fiecare octet al unui fișier: schimbi un
singur octet și numărul e complet altul. Doi oameni care primesc același număr au același
fișier.

```bash
sha256sum report.pdf
```

```text
9f2c4e...a71b  report.pdf
```

Salvezi liniile într-un fișier, îl trimiți cu fișierele, iar cealaltă parte le verifică pe
toate cu `-c`:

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
