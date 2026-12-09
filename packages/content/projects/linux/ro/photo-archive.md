Bunica Sofia și-a luat un telefon nou. Înainte ca cel vechi să ajungă într-un sertar, vrea ca pozele ei să fie în siguranță: sortate pe ani, vara de la mare într-un album al ei și nimic șters din greșeală. Pozele sunt deja copiate de pe telefon, într-un singur dosar. Tu vei face din dosarul acela o arhivă.

**Cu ce pornești.** Toate pozele sunt în `~/telefon`, într-un singur dosar.

Numele fiecărei poze spune când a fost făcută. `IMG_20230715_183040.jpg` e din anul 2023, luna 07, ziua 15, la 18:30:40. E tot ce-ți trebuie ca să le sortezi. Primele trei litere spun ce aplicație a făcut-o: `IMG` vechea aplicație de cameră, `PXL` aplicația de cameră după o actualizare, `Scr` o captură de ecran.

**Ce lași la final.**

- în `telefon`, câte un dosar pentru fiecare an, cu pozele anului aceluia, și nimic răzleț lângă ele
- `~/capturi`, cu fiecare captură de ecran
- `~/albume/vara-2023`, cu pozele din iulie și august 2023
- `~/lista-poze.txt`, o listă cu fiecare poză din arhivă
- dosarele anilor blocate, ca nimeni să nu le poată schimba din greșeală

Câteva cuvinte pe care le vei întâlni:

| Cuvântul         | Ce înseamnă                                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------------------------------ |
| arhivă           | poze sau fișiere ținute în ordine, ca să rămână în siguranță multă vreme                                     |
| captură de ecran | o poză cu ce era pe ecranul telefonului                                                                      |
| album            | un dosar cu poze despre un singur lucru, ca o vacanță                                                        |
| permisiune       | ce are voie un utilizator să facă cu un fișier sau un dosar: să-l citească, să scrie în el sau să-l deschidă |

**Cum lucrezi.** Faci totul în terminalul din dreapta, pas cu pas. Bifează un pas când fișierele arată cum cere el. Când toți pașii sunt gata, apasă **Rulează testele**: ele verifică fișierele din acest terminal. Dacă trec, ai terminat proiectul.

Terminalul pornește din nou de la primele fișiere de fiecare dată când deschizi pagina sau apeși Resetează. Așa că fă pașii dintr-o dată, iar după o resetare fă din nou pașii de dinainte (fiecare e o comandă sau două).

## Uită-te la ce a venit de pe telefon

Câte poze sunt? Află câte poze a făcut fiecare aplicație, fără să numeri de mână.

## Pune capturile deoparte

Capturile de ecran nu sunt amintiri: sunt bilete de autobuz și rețete. Mută-le pe toate, cu o singură comandă, într-un dosar `~/capturi`, lângă `telefon`, nu în el.

## Un dosar pentru fiecare an

În `telefon`, fă un dosar pentru fiecare an al pozelor, cu anul drept nume, și mută fiecare poză în anul ei. Nu rămâne nimic răzleț în `telefon`.

## Albumul de vară

Bunica vrea vacanța de la mare, din iulie și august 2023, într-un album al ei: `~/albume/vara-2023`. Dosarul `albume` nu există încă. Pune pozele din cele două luni în album și păstrează-le și în `2023`.

## Lista pozelor

Scrie o listă cu fiecare poză din arhivă în `~/lista-poze.txt`, ca bunica s-o poată tipări: câte un drum pe fiecare rând, așa cum se vede din interiorul lui `telefon`, deci fiecare începe cu `./`, în ordine de la A la Z.

Apoi verifică dacă nu s-a pierdut nimic pe drum: arhiva are fiecare poză de pe telefon, în afară de capturile de ecran.

## Blochează arhiva

Dosarele anilor nu trebuie să se mai schimbe niciodată. Ia-le tuturor dreptul de a scrie în ele și în tot ce e în ele, și lasă fiecare altă permisiune cum era. Apoi încearcă să ștergi o poză, ca din greșeală, și verifică dacă e tot acolo.

Albumul nu e blocat, ca bunica să mai poată adăuga poze în el.
