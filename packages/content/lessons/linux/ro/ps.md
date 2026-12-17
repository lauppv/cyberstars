Orice program care rulează este un **proces**, cu un număr al lui, **PID**-ul (process
ID). Când un server merge încet, prima întrebare e ce rulează pe el.

**ps** listează procesele. Singur, le arată doar pe cele pornite din terminalul tău. Ca
să vezi fiecare proces de pe mașină, cu linia lui de comandă completă:

Încearcă în terminalul de exercițiu de mai jos, unde rulează două programe:

```playground
list
```

```bash
ps aux
```

```text
USER   PID %CPU %MEM    VSZ   RSS TTY  STAT START TIME COMMAND
ana      1  0.0  0.1   4200  3100 ?    Ss   09:00 0:00 /sbin/init
ana    412  0.3  1.2  98000 24000 ?    S    09:01 0:04 /usr/bin/backup --daily
```

Lista ta va fi puțin mai lungă decât aceasta, iar numerele vor fi altele: PID-urile,
orele, cât folosește fiecare. Găsește în ea `/usr/bin/backup --daily` și
`/usr/bin/music-player --shuffle`, și chiar `ps aux`, spre final.

Coloanele care contează cel mai mult: `PID`, `%CPU` și `%MEM` (cât din procesor și din
memorie folosește) și `COMMAND`, linia de comandă completă cu care a fost pornit.
`ps -ef` e un alt mod des folosit de a cere aceeași listă.

Ca să găsești un proces fără să citești toată lista, **pgrep** le caută după nume; `-a`
afișează lângă PID-ul fiecărei potriviri linia ei de comandă completă, iar `-f` caută în
toată linia de comandă, nu doar în nume:

```playground
find
```

```bash
pgrep -af backup
```

```text
412 /usr/bin/backup --daily
```

PID-ul tău va fi alt număr. `pgrep backup`, fără `-af`, afișează doar numărul.

---

## Misiune: Tura de noapte

Serverul Halvenor merge încet de azi-noapte. Arată fiecare proces de pe el, fiecare cu
linia lui de comandă completă. Apoi găsește, după nume, doar linia jobului de export al
clienților.

**Rezultat așteptat**

Lista completă a proceselor, cu liniile lor de comandă, e pe ecran, la fel și linia
jobului de export cu PID-ul lui, găsită după nume.
