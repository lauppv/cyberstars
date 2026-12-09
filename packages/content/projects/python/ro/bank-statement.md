Irina s-a angajat acum două luni la primul ei job și nu știe unde i se duce salariul. Aplicația băncii poate salva toate plățile ei într-un fișier CSV: un fișier text în care fiecare rând e o înregistrare, iar virgulele despart valorile. Dar e doar o listă lungă de numere.

Așa că Irina își scrie câteva reguli ale ei, de exemplu „tot ce conține Lidl e mâncare”. Vrea un program care pune fiecare plată într-un grup după aceste reguli, apoi îi spune câți bani s-au dus pe fiecare lucru, care lună a costat mai mult și care plăți revin în fiecare lună.

**Datele de intrare** au două părți. Întâi regulile Irinei, câte una pe rând: un cuvânt de căutat, `=` și numele unui grup (grupul îl numim categorie). Un rând gol încheie regulile. Apoi fișierul băncii: un prim rând cu numele coloanelor, apoi câte o plată pe fiecare rând: data, descrierea și suma. Banii intrați sunt pozitivi, banii cheltuiți sunt negativi:

```text
mega image=mancare
lidl=mancare
netflix=distractie
spotify=distractie
cinema=distractie
salariu=venit
chirie=casa
enel=casa
uber=transport

data,descriere,suma
2026-09-01,Salariu ACME SRL,4500.00
2026-09-02,Chirie septembrie,-1500.00
2026-09-03,"Mega Image, Str. Mare 12",-212.40
2026-09-05,Netflix,-49.99
2026-09-10,Cursa Uber,-23.50
2026-09-14,Lidl Calea Parcului,-180.10
2026-09-20,Factura Enel,-161.00
2026-09-25,Spotify,-25.99
2026-10-01,Salariu ACME SRL,4500.00
2026-10-02,Chirie octombrie,-1500.00
2026-10-04,Farmacia din colt,-64.25
2026-10-05,Netflix,-49.99
2026-10-09,"Cinema City, Mall",-58.00
2026-10-25,Spotify,-25.99
2026-10-28,Cadou de la mama,300.00
```

**Rezultatul** pentru aceste date, când programul e gata:

```text
Reguli: 9, tranzactii: 15
Intrari: 9300.00
Iesiri: 3851.21
Ramas: 5448.79

Cheltuieli pe categorii:
  casa          3161.00   82%
  mancare        392.50   10%
  distractie     209.96    5%
  altele          64.25    2%
  transport       23.50    1%

Cheltuieli pe luni:
  2026-09    2152.98
  2026-10    1698.23

Cele mai mari cheltuieli:
  2026-09-02  Chirie septembrie  1500.00
  2026-10-02  Chirie octombrie  1500.00
  2026-09-03  Mega Image, Str. Mare 12  212.40

Abonamente:
  Netflix  49.99 pe luna (2 luni)
  Spotify  25.99 pe luna (2 luni)
```

Câteva cuvinte pe care le vei întâlni:

| Cuvântul   | Ce înseamnă                                                            |
| ---------- | ---------------------------------------------------------------------- |
| tranzacție | un rând din fișierul băncii: bani care au intrat sau au ieșit          |
| categorie  | grupul în care intră o tranzacție, ca `mancare` sau `casa`             |
| cheltuială | o tranzacție prin care au ieșit bani (o sumă negativă)                 |
| abonament  | aceeași plată, cu aceeași sumă, în două luni sau mai multe, ca Netflix |

**Ca să încerci programul**, apasă Rulează, dă clic în caseta cu rezultatul și lipește datele de intrare. Apoi apasă **Termină inputul** sub caseta cu rezultatul (sau Ctrl + D). Asta îi spune programului că nu mai vin rânduri, așa că poate afișa raportul.

Construiește programul pas cu pas, într-un singur fișier. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele îi dau programului fișierele altor oameni. Dacă trec toate, ai terminat proiectul.

## Citește regulile și extrasul

Citește întâi regulile, până la rândul gol. Apoi citește rândul cu numele coloanelor și nu-l păstra. Apoi citește tranzacțiile până se termină datele de intrare: când nu mai sunt rânduri, `input()` se oprește cu o eroare numită `EOFError`. Prinde-o și ieși din buclă.

Afișează câte reguli și câte tranzacții ai citit:

```text
Reguli: 9, tranzactii: 15
```

## Virgule în descriere

Uită-te la rândul cu Mega Image. Descrierea lui are o virgulă a ei, așa că banca a pus-o între ghilimele:

```text
2026-09-03,"Mega Image, Str. Mare 12",-212.40
```

Dacă tai acest rând la fiecare virgulă, obții patru bucăți, nu trei. Dar data nu are niciodată virgulă, și nici suma. Așa că taie doar la prima virgulă și la ultima:

- `linie.split(',', 1)` taie o dată, de la stânga
- `rest.rsplit(',', 1)` taie o dată, de la dreapta
- `strip('"')` scoate ghilimelele din descriere

Păstrează sumele ca număr întreg de bani, nu ca numere cu zecimale: `round(float(suma) * 100)` face din `-212.40` numărul `-21240`. Sumele de numere întregi sunt mereu exacte, iar cele de numere cu zecimale uneori nu sunt.

## Pune-o pe fiecare într-o categorie

O tranzacție intră în categoria **primei** reguli al cărei cuvânt apare în descrierea ei. Literele mici și mari nu contează: `Mega Image` se potrivește cu `mega image`. Când nu se potrivește nicio regulă, categoria este `altele`.

Apoi afișează ce a intrat, ce a ieșit (ca număr pozitiv) și ce a rămas, cu două cifre după punct:

```text
Intrari: 9300.00
Iesiri: 3851.21
Ramas: 5448.79
```

## Unde s-au dus banii

Afișează un rând gol și `Cheltuieli pe categorii:`. Apoi câte un rând pentru fiecare categorie care are cheltuieli: întâi suma cea mai mare, iar la sume egale după nume, de la A la Z. Aici contează doar banii care au ieșit, niciodată cei care au intrat. Fiecare rând arată și partea categoriei din toți banii cheltuiți, în procente:

```text
Cheltuieli pe categorii:
  casa          3161.00   82%
  mancare        392.50   10%
  distractie     209.96    5%
  altele          64.25    2%
  transport       23.50    1%
```

Fiecare rând se face așa:

| Ce scrii                                 | Lățimea                        | Partea  |
| ---------------------------------------- | ------------------------------ | ------- |
| două spații                              |                                |         |
| categoria                                | cel mai lung nume de categorie | stânga  |
| două spații                              |                                |         |
| suma, cu două cifre după punct           | 9                              | dreapta |
| două spații                              |                                |         |
| procentul, rotunjit cu `round`, apoi `%` | 3                              | dreapta |

## Lună de lună

Afișează un rând gol și `Cheltuieli pe luni:`. Apoi banii cheltuiți în fiecare lună, întâi luna cea mai veche. Luna înseamnă primele șapte caractere ale datei (`2026-09`). Fiecare rând are două spații, luna, două spații și suma aliniată la dreapta pe 9 caractere:

```text
Cheltuieli pe luni:
  2026-09    2152.98
  2026-10    1698.23
```

## Cele mai mari cheltuieli

Afișează un rând gol și `Cele mai mari cheltuieli:`. Apoi cele mai mari trei cheltuieli, întâi cea mai mare. Dacă două sunt egale, prima vine cea cu data mai veche. Fiecare rând are două spații, data, două spații, descrierea, două spații și suma:

```text
Cele mai mari cheltuieli:
  2026-09-02  Chirie septembrie  1500.00
  2026-10-02  Chirie octombrie  1500.00
  2026-09-03  Mega Image, Str. Mare 12  212.40
```

Dacă sunt mai puțin de trei cheltuieli, scrie-le pe cele care sunt.

## Abonamente

Un abonament este o cheltuială cu aceeași descriere și aceeași sumă în două luni diferite sau mai multe. Afișează un rând gol și `Abonamente:`, apoi câte un rând pentru fiecare: întâi suma cea mai mare, iar la sume egale după descriere. Spune în câte luni diferite a apărut:

```text
Abonamente:
  Netflix  49.99 pe luna (2 luni)
  Spotify  25.99 pe luna (2 luni)
```

De la 20 în sus punem „de”: `(20 de luni)`. Regula ține de ultimele două cifre: `(101 luni)`, dar `(120 de luni)`. Dacă nu e niciun abonament, afișează `Abonamente: niciunul` în locul a toate acestea.

Aici te ajută un dicționar: cheia este perechea (descriere, sumă), iar valoarea este setul de luni în care a apărut. O singură trecere prin cheltuieli îl umple. Irina a renunțat la unul dintre abonamente chiar în aceeași seară.
