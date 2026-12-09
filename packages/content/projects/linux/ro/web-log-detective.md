Nelu are o pizzerie mică, cu un site pentru meniu și pentru comenzile online. De ieri, site-ul pare lent, clienții spun că lipsesc unele pagini, iar Nelu crede că cineva încearcă să intre peste el. Serverul web notează fiecare cerere la care răspunde, așa că răspunsurile sunt în jurnalul lui. Îl vei citi cu uneltele pe care le știi și îi vei lăsa lui Nelu un raport.

**Cu ce pornești.** Jurnalul de ieri, `~/jurnale/access.log`, cu câte o cerere pe fiecare rând.

**Ce faci.** Fiecare pas salvează ce găsește într-un fișier din `~/raport`:

| Fișierul              | Ce conține                                                 |
| --------------------- | ---------------------------------------------------------- |
| `negasite.txt`        | cererile pentru pagini care nu existau                     |
| `top-vizitatori.txt`  | cele cinci adrese care au cerut cel mai mult               |
| `pagini-stricate.txt` | fiecare pagină care lipsește, cu de câte ori a fost cerută |
| `pe-ore.txt`          | câte cereri au venit în fiecare oră                        |
| `intrus.txt`          | fiecare rând al vizitatorului care a încercat să intre     |
| `rezumat.txt`         | raportul, în cinci rânduri                                 |

Câteva cuvinte pe care le vei întâlni:

| Cuvântul     | Ce înseamnă                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------- |
| cerere       | un browser care cere serverului o pagină                                                          |
| jurnal       | un fișier în care serverul scrie un rând pentru fiecare cerere                                    |
| adresă IP    | numărul calculatorului care a trimis o cerere, ca `81.12.40.7`                                    |
| cod de stare | răspunsul serverului: `200` pagina exista, `404` nu exista, `401` o autentificare a fost refuzată |
| byte         | cea mai mică unitate de date: o literă de text e cam un byte                                      |
| intrus       | cineva care încearcă să intre fără să aibă voie                                                   |

**Cum lucrezi.** Faci totul în terminalul din dreapta, pas cu pas. Bifează un pas când fișierul lui conține ce cere pasul. Când toți pașii sunt gata, apasă **Rulează testele**: ele verifică fișierele din acest terminal. Dacă trec, ai terminat proiectul.

Terminalul pornește din nou de la primele fișiere de fiecare dată când deschizi pagina sau apeși Resetează. Așa că fă pașii dintr-o dată, iar după o resetare fă din nou pașii de dinainte (fiecare e o comandă sau două).

## Uită-te la jurnal

Înainte de orice, uită-te cum începe și cum se termină jurnalul și numără câte cereri are: raportul are nevoie de numărul acesta.

Un rând arată așa:

```text
81.12.40.7 - - [06/Nov/2026:09:37:25] "GET /meniu HTTP/1.1" 200 8240
```

Cu spații între ele, are: adresa IP a vizitatorului, două liniuțe, ora între paranteze drepte, cererea între ghilimele (metoda, pagina și protocolul), codul de stare și câți bytes a trimis serverul.

## Pagini care nu existau

Salvează fiecare cerere la care serverul a răspuns cu `404` în `~/raport/negasite.txt`: rânduri întregi, în ordinea din jurnal. Ai grijă: `404` poate fi și parte dintr-o oră sau dintr-un număr de bytes, iar rândurile acelea nu-și au locul aici. Numără-le și pe ele.

## Vizitatorii cei mai activi

Ce adrese au cerut cel mai mult? Salvează cele mai active cinci în `~/raport/top-vizitatori.txt`, cea mai activă prima. Fiecare rând e un număr și apoi adresa, ca acesta, inventat:

```text
     12 10.0.0.5
```

## Linkuri stricate

Rândurile cu 404 îți spun ce pagini au vrut clienții și n-au găsit. Salvează fiecare pagină care lipsește o singură dată în `~/raport/pagini-stricate.txt`, cu de câte ori a fost cerută, cea mai cerută prima: un număr, apoi pagina.

Nelu va ști ce pagini să pună la loc.

## Orele cele mai aglomerate

Numără cererile din fiecare oră a zilei și salvează-le în `~/raport/pe-ore.txt`, în ordinea orelor: un număr, apoi ora, cu două cifre, cum o scrie jurnalul.

Multe cereri la prânz sunt ceva normal. Caută o oră care nu e normală.

## Vizitatorul de noapte

Cineva a avut de lucru cât pizzeria era închisă. Uită-te la autentificările pe care serverul le-a refuzat și numără-le pentru fiecare adresă: o adresă e foarte diferită de celelalte. Salvează fiecare rând al acelei adrese în `~/raport/intrus.txt`, ca Nelu să le poată trimite firmei care îi ține site-ul și să blocheze adresa.

Uită-te și la primul și la ultimul ei rând: cât a ținut?

## Cât s-a trimis

Ultimul câmp al fiecărui rând e câți bytes a trimis serverul. Adună-i pe toți: atât a trimis site-ul într-o zi.

## Raportul

Scrie `~/raport/rezumat.txt` din terminal, cu numerele pe care le-ai găsit, câte unul pe fiecare rând:

```text
Cereri: <cate cereri are jurnalul>
Negasite: <la cate s-a raspuns cu 404>
Ora cea mai aglomerata: <ora cu cele mai multe cereri, doua cifre>
Intrus: <adresa> (<cate autentificari i-au fost refuzate> autentificari refuzate)
Bytes trimisi: <totalul>
```

Acum `ls raport` scrie cele șase fișiere pe care le va citi Nelu.
