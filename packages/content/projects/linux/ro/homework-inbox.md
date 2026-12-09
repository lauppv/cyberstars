Doamna Pop predă programare unei clase de șase elevi. Elevii își pun temele într-un dosar comun: trei teme până acum, fiecare un fișier Python cu numele elevului. Înainte să dea note duminică, vrea să știe ce a venit, ce lipsește, ce fișiere sunt stricate și dacă a copiat cineva. Tu vei afla pentru ea.

**Cu ce pornești.** Fișierele cu teme sunt în `~/teme`, iar lista clasei e în `~/catalog.txt`, câte un nume pe fiecare rând. Numele fiecărui fișier e ca `ana_tema2.py`: elevul, o liniuță de jos, apoi tema.

**Ce faci.**

| Fișierul              | Ce conține                                       |
| --------------------- | ------------------------------------------------ |
| `~/goale.txt`         | fișierele cu teme goale                          |
| `~/tema3-primite.txt` | elevii care au trimis tema 3                     |
| `~/tema3-lipsa.txt`   | elevii care n-au trimis tema 3                   |
| `~/notite.txt`        | o notiță scurtă pentru doamna Pop cu ce ai găsit |

Iar la final, în `teme`, câte un dosar pentru fiecare temă, cu fișierele ei în el.

Câteva cuvinte pe care le vei întâlni:

| Cuvântul      | Ce înseamnă                                                   |
| ------------- | ------------------------------------------------------------- |
| fișier trimis | un fișier pe care l-a trimis un elev                          |
| catalog       | lista elevilor din clasă                                      |
| comentariu    | în Python, un rând care începe cu `#`: calculatorul îl sare   |
| `# TODO`      | un comentariu pe care elevii îl scriu pentru ce n-au terminat |

**Cum lucrezi.** Faci totul în terminalul din dreapta, pas cu pas. Bifează un pas când ai răspunsul lui sau când fișierul lui conține ce cere pasul. Când toți pașii sunt gata, apasă **Rulează testele**: ele verifică fișierele din acest terminal. Dacă trec, ai terminat proiectul.

Terminalul pornește din nou de la primele fișiere de fiecare dată când deschizi pagina sau apeși Resetează. Așa că fă pașii dintr-o dată, iar după o resetare fă din nou pașii de dinainte (fiecare e o comandă sau două).

## Ce a venit

Câte fișiere sunt în `teme`? Și câte au venit pentru fiecare temă?

## Fișiere stricate

Când o trimitere nu merge, rămâne un fișier gol. Salvează lista fișierelor goale din `teme` în `~/goale.txt`, ca drumuri care încep cu `teme/`. Doamna Pop le va cere acelor elevi să-și trimită din nou lucrarea.

## Cine n-a trimis tema 3

Scrie numele elevilor care au trimis tema 3 în `~/tema3-primite.txt`: câte unul pe fiecare rând, doar numele, în ordine de la A la Z.

Apoi salvează elevii din catalog care **nu** sunt în acel fișier în `~/tema3-lipsa.txt`, fără să tastezi tu vreun nume.

Ai grijă: un nume scurt nu trebuie să ascundă unul mai lung. O elevă pe nume `ana` nu trebuie să facă să pară că `diana` și-a trimis tema.

## Cine a copiat

Fiecare fișier începe cu un comentariu care spune cine l-a scris, ca `# Autor: Ana`. Uită-te la autorul fiecărui fișier cu tema 2, lângă numele fișierului. Unul dintre ei nu e numele de pe fișier. Verifică dacă cele două programe sunt chiar la fel, rând cu rând.

## Lucru neterminat

Câte comentarii `# TODO` sunt în fiecare fișier cu tema 3?

Cineva a mai uitat un rând pe care l-a folosit ca să găsească o greșeală: `print("debug")`. Găsește-l în fiecare fișier `.py`, cu numărul rândului lui. Ai grijă la ghilimelele din model.

## Cine a scris cel mai mult

Câte rânduri are fiecare fișier cu tema 3? Scrie-le de la cel mai scurt. Mai scurt nu înseamnă mereu mai rău: compară cu comentariile TODO pe care le-ai numărat.

## Un dosar pentru fiecare temă

Notarea e mai ușoară o temă pe rând. În `teme`, fă câte un dosar pentru fiecare temă, `tema1`, `tema2` și `tema3`, și mută fiecare fișier în dosarul temei lui. Nu rămâne nimic răzleț în `teme`.

La final, scrie-i doamnei Pop o notiță, `~/notite.txt`, cu ce ai găsit, câte un lucru pe fiecare rând:

```text
Fisier gol: <elev> <tema>
Lipsa tema3: <elevi, despartiti prin virgula si spatiu>
Copiat tema2: <cine a predat-o> (de la <cine a scris-o>)
Print de depanare uitat: <elev> <tema>
```

Scrie numele cu litere mici, ca în fișiere, iar temele ca `tema1`, `tema2` sau `tema3`.
