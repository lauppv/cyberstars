Un mic magazin alimentar ține evidența câte bucăți are din fiecare produs într-un program care uită tot când se ia curentul, iar iarna asta se întâmplă des. Proprietarul vrea ca numerele să fie salvate pe disc și vrea să găsească orice produs imediat, chiar dacă are sute. Tu vei construi în C genul de stocare din care sunt făcute bazele de date adevărate: un singur fișier binar tăiat în locuri de aceeași mărime, în care numele unui produs îți spune la ce loc să sari.

**Cum funcționează.** Programul citește comenzi și răspunde imediat la fiecare. Iată o sesiune așa cum o vezi în caseta cu rezultatul când rulezi un program terminat. După fiecare comandă pe care o tastezi vine răspunsul:

```text
Depozit gata: 101 locuri, 2424 de octeti
pune nuci 4
nuci = 4 (locul 31)
pune peste 2
peste = 2 (locul 32)
pune salata 6
salata = 6 (locul 33)
pune nuci 5
nuci = 5 (locul 31, era 4)
citeste salata
salata = 6 (3 locuri verificate)
citeste zahar
zahar nu exista (1 loc verificat)
sterge peste
Am sters peste din locul 32
citeste salata
salata = 6 (3 locuri verificate)
citeste peste
peste nu exista (4 locuri verificate)
arata
locul  31: nuci = 5
locul  32: (sters)
locul  33: salata = 6
pune drojdie 9
drojdie = 9 (locul 32)
arata
locul  31: nuci = 5
locul  32: drojdie = 9
locul  33: salata = 6
statistici
chei: 3, sterse: 0, goale: 98, fisier: 2424 de octeti
iesire
La revedere
```

Comenzile:

| Comanda                  | Ce face                                                        |
| ------------------------ | -------------------------------------------------------------- |
| `pune <cheie> <valoare>` | păstrează un număr întreg sub un nume, cheia                   |
| `citeste <cheie>`        | găsește numărul păstrat sub o cheie                            |
| `sterge <cheie>`         | șterge o cheie                                                 |
| `arata`                  | arată fiecare loc care nu e gol                                |
| `statistici`             | numără locurile de fiecare fel și spune cât de mare e fișierul |
| `iesire`                 | oprește programul                                              |

Câteva cuvinte pe care le vei întâlni:

| Cuvântul  | Ce înseamnă                                                                       |
| --------- | --------------------------------------------------------------------------------- |
| cheie     | numele sub care se păstrează o valoare, ca `nuci`                                 |
| loc       | un loc din fișier pentru o cheie și valoarea ei. Toate locurile au aceeași mărime |
| hash      | un număr făcut dintr-o cheie, care spune în ce loc intră cheia                    |
| coliziune | două chei cu același hash, deci care vor același loc                              |

**Ca să încerci programul**, apasă Rulează și tastează comenzile în caseta cu rezultatul, câte una pe rând. `iesire` oprește programul.

Construiește programul pas cu pas, într-un singur fișier C. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele umplu alte magazine. Dacă trec toate, ai terminat proiectul.

## Un fișier de locuri

Depozitul este un fișier, `depozit.db`, cu 101 înregistrări. Fiecare înregistrare e un struct, și toate au aceeași mărime:

```c
struct Record {
    char key[16];
    int value;
    int state;  /* 0 gol, 1 folosit, 2 sters */
};
```

Deschide fișierul cu `fopen("depozit.db", "w+b")`. Asta face un fișier nou și gol de fiecare dată când pornește programul și te lasă să-l citești și să scrii în el, în binar. Scrie 101 înregistrări pline de zerouri cu `fwrite`. Apoi afișează cât de mare e fișierul: de 101 ori `sizeof(struct Record)`:

```text
Depozit gata: 101 locuri, 2424 de octeti
```

Apoi citește comenzi până la `iesire`, afișează `La revedere` și închide fișierul cu `fclose`. Citește fiecare cuvânt de comandă cu `scanf("%s", cmd)` și folosește `strcmp` ca să vezi care este. Pentru orice alt cuvânt, afișează `Comanda necunoscuta: striga` și sari peste restul rândului lui.

## Sari la un loc

Toate înregistrările au aceeași mărime, așa că locul `i` începe la octetul `i * sizeof(struct Record)`. `fseek(db, offset, SEEK_SET)` merge imediat la orice octet al fișierului, fără să citească ce e înaintea lui.

Scrie două funcții, `read_slot(i, &record)` și `write_slot(i, &record)`. Fiecare face un `fseek`, apoi un `fread` sau un `fwrite` al unei înregistrări. De acum înainte, programul nu mai ține niciodată înregistrările în memorie: fiecare comandă citește și scrie în fișier.

## În ce loc intră o cheie

Un **hash** transformă o cheie într-un număr de loc. Pornește de la 0. Pentru fiecare caracter al cheii, înmulțește cu 31, adună caracterul și păstrează restul împărțirii la 101:

```c
h = (h * 31 + c) % 101;
```

`mere` merge la locul 68, `nuci` la locul 31. Aceeași cheie merge mereu la același loc, așa că găsirea ei ia un singur salt.

## Pune și citește

- `pune <cheie> <valoare>` păstrează un număr întreg sub o cheie de cel mult 15 caractere, în locul cheii, și spune unde: `nuci = 4 (locul 31)`. Dacă pui o cheie care există deja, i se schimbă valoarea: `nuci = 5 (locul 31, era 4)`
- `citeste <cheie>` citește înapoi valoarea și spune la câte locuri s-a uitat: `salata = 6 (3 locuri verificate)`, sau `zahar nu exista (1 loc verificat)`. De la 20 în sus punem „de”: `20 de locuri verificate`, după ultimele două cifre, ca la `101 locuri`

Dar și `peste` și `salata` au hash-ul 31. Când în locul unei chei e altă cheie, încearcă locul următor, apoi următorul (după locul 100 vine locul 0). Oprește-te când găsești cheia sau un loc gol, care înseamnă că cheia nu e în depozit:

```text
pune nuci 4
nuci = 4 (locul 31)
pune peste 2
peste = 2 (locul 32)
pune salata 6
salata = 6 (locul 33)
citeste salata
salata = 6 (3 locuri verificate)
```

O cheie nouă intră în primul loc care nu e folosit. Când toate locurile sunt folosite, `pune` afișează `Depozitul e plin`. O cheie mai lungă de 15 caractere afișează `Cheile au cel mult 15 caractere`. Un `pune` fără un număr întreg afișează `Folosire: pune <cheie> <valoare>`.

## Șterge fără să rupi lanțul

`sterge <cheie>` șterge o cheie: `Am sters peste din locul 32`, sau `peste nu exista (4 locuri verificate)`.

Ai grijă aici. Dacă doar ai goli locul 32, un `citeste salata` s-ar opri la locul gol 32 și n-ar mai ajunge niciodată la `salata` din locul 33. Așa că un loc șters primește starea 2, șters. O căutare trece de el, ca de un loc folosit, dar `pune` poate pune acolo o cheie nouă.

După ce ștergi `peste`, `salata` se găsește tot din 3 verificări, iar următoarea cheie nouă, `drojdie`, ia locul 32.

## Vezi înăuntru

`arata` scrie, în ordine, fiecare loc care nu e gol. Numărul locului e aliniat la dreapta pe 3 caractere:

```text
locul  31: nuci = 5
locul  32: (sters)
locul  33: salata = 6
```

Când toate locurile sunt goale, afișează `Depozitul e gol`.

`statistici` numără locurile de fiecare fel și întreabă fișierul cât de mare e: `fseek` până la capăt (`SEEK_END`), apoi `ftell` spune unde ești, iar asta e mărimea:

```text
chei: 3, sterse: 0, goale: 98, fisier: 2424 de octeti
```

Fișierul nu crește niciodată: fiecare schimbare scrie peste un loc, chiar acolo unde e. Acum numerele magazinului sunt în siguranță toată iarna.
