Librăria din colț le cere clienților să se înscrie la newsletter, pe o tabletă de lângă casă. Un an de înscrieri stă într-un singur fișier text. Unele sunt scrise cu majuscule, unele apar de două ori, câteva nu sunt deloc adrese de email, iar doi oameni au cerut să fie scoși de pe listă. Proprietarul vrea să trimită primul newsletter vineri, la o listă curată.

**Cu ce pornești.** Două fișiere în `~/newsletter`: `inscrieri.txt`, câte o adresă pe fiecare rând, și `dezabonati.txt`, oamenii care au cerut să fie scoși.

**Ce faci.** Fiecare pas citește fișierul scris de pasul de dinainte și scrie unul nou, ca să te poți uita oricând înapoi la ce s-a schimbat:

| Fișierul     | Ce conține                        |
| ------------ | --------------------------------- |
| `pas1.txt`   | înscrierile fără rânduri goale    |
| `pas2.txt`   | aceleași, cu litere mici          |
| `pas3.txt`   | fiecare adresă o dată, sortate    |
| `pas4.txt`   | doar adresele adevărate           |
| `lista.txt`  | lista la care pleacă newsletterul |
| `scoala.txt` | adresele școlii din cartier       |

La final, cele patru fișiere `pas` dispar: rămân doar cele două fișiere primite, `lista.txt` și `scoala.txt`.

Câteva cuvinte pe care le vei întâlni:

| Cuvântul   | Ce înseamnă                                                                  |
| ---------- | ---------------------------------------------------------------------------- |
| înscriere  | un om care și-a dat adresa pentru newsletter                                 |
| dezabonare | cererea de a fi scos de pe o listă                                           |
| domeniu    | partea unei adrese de după `@`, ca `gmail.com`                               |
| model      | un text scurt care spune ce rânduri să găsești, ca cele pe care le ia `grep` |

**Cum lucrezi.** Faci totul în terminalul din dreapta, pas cu pas. Bifează un pas când fișierul lui conține ce cere pasul. Când toți pașii sunt gata, apasă **Rulează testele**: ele verifică fișierele din acest terminal. Dacă trec, ai terminat proiectul.

Terminalul pornește din nou de la primele fișiere de fiecare dată când deschizi pagina sau apeși Resetează. Așa că fă pașii dintr-o dată, iar după o resetare fă din nou pașii de dinainte (fiecare e o comandă sau două).

## Uită-te la înscrieri

Câte rânduri are `inscrieri.txt`? Uită-te la ele cu numerele rândurilor: vei vedea imediat câteva dintre probleme.

## Scoate rândurile goale

Cineva a apăsat Enter fără să scrie nimic. Salvează fiecare rând care nu e gol în `pas1.txt`.

Un lucru nou: într-un model pentru `grep`, `^` înseamnă începutul unui rând, iar `$` sfârșitul lui, așa că un model poate spune cum trebuie să arate un rând întreg.

## Un singur fel de a scrie

Adreselor de email nu le pasă de majuscule, dar unei liste da: pentru `sort` și `uniq`, `Ana@Gmail.com` și `ana@gmail.com` sunt două rânduri diferite. Scrie fiecare rând din `pas1.txt` cu litere mici în `pas2.txt` și verifică să nu mai rămână nicio majusculă.

Un lucru nou: `awk` are o funcție care transformă textul în litere mici, `tolower`.

## Fiecare o singură dată

Acum poți vedea adresele care apar de două ori. Află care adrese apar de mai multe ori. Apoi scrie fiecare adresă o singură dată, sortate, în `pas3.txt`.

## Doar adrese adevărate

O adresă adevărată are un `@` și un punct undeva după el. Uită-te întâi la rândurile care **nu** arată așa, ca să fii sigur că arunci doar gunoaie. Apoi păstrează-le pe cele bune în `pas4.txt`.

Ai grijă: într-un model, un `.` simplu se potrivește cu orice caracter, nu doar cu un punct.

Proprietarul le va cere oamenilor cu o adresă stricată s-o scrie din nou data viitoare când vin în librărie.

## Scoate-i pe cei care au cerut

Salvează `lista.txt`, lista la care pleacă newsletterul: fiecare rând din `pas4.txt`, în afară de oamenii din `dezabonati.txt`, tot sortate. Nu le tasta adresele: lasă fișierul să spună cine sunt.

Un lucru nou: `grep` își poate citi modelele dintr-un fișier, câte unul pe fiecare rând. `grep --help` îți spune ce opțiune face asta.

## Cine îl citește

Proprietarul vrea să știe și unde sunt cititorii. Numără adresele din `lista.txt` pentru fiecare domeniu, cel mai des întâlnit primul.

Școala din cartier va primi și un afiș, așa că pune adresele din `lista.txt` care se termină cu `@scoala.ro` în `scoala.txt`. Ai grijă ca o adresă ca `cineva@scoala.ro.exemplu.com` să nu poată intra.

## Fă ordine

Cele patru fișiere `pas` au fost doar ca să te ajute. Șterge-le cu o singură comandă. Acum dosarul `newsletter` conține cele două fișiere primite, `lista.txt` și `scoala.txt`, și nimic altceva.
