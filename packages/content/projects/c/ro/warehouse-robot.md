O mică librărie online a cumpărat un robot pentru depozitul ei: un cărucior mic care merge printre rafturi și aduce cutii la masa unde se împachetează comenzile. A venit fără program. Proprietarul desenează depozitul ca o hartă din caractere și scrie lista locurilor de vizitat. Programul tău în C găsește cel mai scurt drum între ele, adună tot traseul și desenează drumul pe hartă, ca proprietarul să-l poată verifica.

**Datele de intrare** încep cu înălțimea și lățimea hărții. Apoi vine harta, câte un rând pe fiecare linie, iar la final comanda: stațiile de vizitat:

```text
7 12
R...........
.##.##.##.#.
.#A.#B.#C.#.
.##.##.##.#.
............
.#D.#E.###..
.##.##......
comanda: C A E
```

Caracterele hărții:

| Caracterul             | Ce este                                              |
| ---------------------- | ---------------------------------------------------- |
| `R`                    | casa robotului: pornește de aici și se întoarce aici |
| `#`                    | un raft: robotul nu poate trece prin el              |
| `.`                    | podea                                                |
| orice altă literă mare | o stație, un loc pe care robotul îl poate vizita     |

**Rezultatul** pentru aceste date, când programul e gata:

```text
Depozit 7x12, statii: 5, de luat: 3
R -> C: 12 pasi
C -> A: 12 pasi
A -> E: 6 pasi
E -> R: 10 pasi
Total: 40 de pasi

R*********..
.##*##.##*#.
.#A*#B.#C*#.
.##*##.##.#.
...***......
.#D.#E.###..
.##.##......
```

Robotul merge la C, apoi la A, apoi la E, apoi acasă. Fiecare parte a traseului este o etapă. Pătratele cu `*` arată pe unde a mers.

**Ca să încerci programul**, apasă Rulează, dă clic în caseta cu rezultatul și lipește datele de intrare. Apoi apasă **Termină inputul** sub caseta cu rezultatul (sau Ctrl + D): programul citește comanda până se termină datele de intrare.

Construiește programul pas cu pas, într-un singur fișier C. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele îți trimit robotul prin alte depozite. Dacă trec toate, ai terminat proiectul.

## Harta și comanda

Citește înălțimea și lățimea (cel mult 30 pe 60). Citește fiecare rând al hărții cu `scanf("%60s", ...)`. Apoi sari peste cuvântul `comanda:` și citește literele stațiilor până se termină datele de intrare.

Afișează un rând despre sarcină. Stațiile sunt toate literele mari de pe hartă, în afară de `R`:

```text
Depozit 7x12, statii: 5, de luat: 3
```

## Cât de departe e totul

Robotul se mută câte un pătrat odată: în sus, în jos, la stânga sau la dreapta. Ca să găsești cel mai scurt drum de la un pătrat la toate celelalte, folosește o **căutare în lățime** (breadth-first search). Ea are nevoie de o coadă de pătrate: două tablouri (pentru rând și pentru coloană), cu un indice pentru capul cozii, de unde ies pătratele, și unul pentru coada ei, unde intră.

1. pune distanța fiecărui pătrat la -1, adică încă necunoscută. Pune distanța startului la 0 și pune startul în coadă
2. ia pătratul din capul cozii. Uită-te la vecinii lui în ordinea sus, jos, stânga, dreapta. Un vecin care e în hartă, nu e raft și e încă la -1 primește distanța acestui pătrat plus unu și intră la coada cozii
3. repetă până se golește coada

Coada dă pătratele în ordinea în care au fost găsite, așa că fiecare pătrat e atins prima dată pe un drum cât mai scurt.

## O etapă

Pornește căutarea din pătratul robotului și citește distanța primei stații. Afișează etapa:

```text
R -> C: 12 pasi
```

Pentru un singur pas, scrie `1 pas`, iar de la 20 în sus punem „de”: `40 de pasi`. Regula ține de ultimele două cifre: `101 pasi`, dar `120 de pasi`.

## Tot traseul

Apoi mergi de la acea stație la următoarea și așa mai departe, iar la final înapoi la `R`. Fiecare etapă pornește o căutare nouă de unde e robotul. După ultima etapă, afișează totalul:

```text
R -> C: 12 pasi
C -> A: 12 pasi
A -> E: 6 pasi
E -> R: 10 pasi
Total: 40 de pasi
```

## Când nu poate merge

Două lucruri opresc traseul, după etapele afișate până atunci:

- o stație din comandă care nu e pe hartă: `A -> Z: nu exista statia Z`
- o stație închisă de rafturi din toate părțile: `A -> D: nu se poate ajunge acolo` (distanța ei a rămas -1)

## Desenează drumul

După total, afișează un rând gol și harta cu drumul desenat pe ea. Fiecare pătrat de podea pe care a trecut vreo etapă devine `*`. Stațiile și `R` își păstrează literele:

```text
R*********..
.##*##.##*#.
.#A*#B.#C*#.
.##*##.##.#.
...***......
.#D.#E.###..
.##.##......
```

Ca să știi drumul, nu doar cât de lung e, căutarea trebuie să țină minte pentru fiecare pătrat pătratul din care a venit. De la stație, urmează-le înapoi până la start și desenează fiecare pătrat de pe drum.

Pot exista mai multe drumuri cele mai scurte. Ordinea în care te uiți la vecini, sus, jos, stânga, dreapta, decide care se desenează, așa că harta ta e aceeași cu harta din teste. Proprietarul a verificat de mână primul traseu și n-a găsit nimic mai scurt.
