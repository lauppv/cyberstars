Clubul de șah de la casa de cultură a orașului îi învață pe copii sâmbăta dimineața, iar copiii întreabă mereu același lucru: „Poate nebunul meu să meargă acolo?” Antrenorul vrea un program mic în care să încerce mutări. El trebuie să știe cum se mută fiecare piesă, să refuze o mutare greșită și să spună de ce, să spună când un rege e atacat și să știe când s-a terminat partida. În Java, fiecare fel de piesă poate fi o clasă care își știe propriile mutări.

**Cum funcționează.** Programul citește întâi o tablă, apoi mutări, și răspunde imediat la fiecare mutare. Iată o sesiune așa cum o vezi în caseta cu rezultatul când rulezi un program terminat. După rândurile pe care le tastezi vin răspunsurile programului:

```text
tcndrnct
pppppppp
........
........
........
........
PPPPPPPP
TCNDRNCT
8 t c n d r n c t
7 p p p p p p p p
6 . . . . . . . .
5 . . . . . . . .
4 . . . . . . . .
3 . . . . . . . .
2 P P P P P P P P
1 T C N D R N C T
  a b c d e f g h
e2 e4
1. Alb: pion e2-e4
e7 e5
1... Negru: pion e7-e5
f1 c4
2. Alb: nebun f1-c4
b8 c6
2... Negru: cal b8-c6
d1 h5
3. Alb: dama d1-h5
g8 f6
3... Negru: cal g8-f6
h5 f7
4. Alb: dama h5-f7, ia pionul, sah mat! Castiga albul
8 t . n d r n . t
7 p p p p . D p p
6 . . c . . c . .
5 . . . . p . . .
4 . . N . P . . .
3 . . . . . . . .
2 P P P P . P P P
1 T C N . R . C T
  a b c d e f g h
```

Acesta e matul în patru mutări în care cade o dată fiecare începător.

Literele tablei:

| Litera | Piesa         | Cum se mută                                                                  |
| ------ | ------------- | ---------------------------------------------------------------------------- |
| `R`    | rege          | un pătrat în orice direcție                                                  |
| `D`    | damă          | ca un turn sau ca un nebun                                                   |
| `T`    | turn          | oricâte pătrate în linie dreaptă: de-a latul sau în sus și în jos            |
| `N`    | nebun         | oricâte pătrate pe o diagonală                                               |
| `C`    | cal           | în L: două pătrate într-o parte și un pătrat în cealaltă, sărind peste orice |
| `P`    | pion          | înainte, cu reguli speciale (vezi pasul Pionii)                              |
| `.`    | un pătrat gol |                                                                              |

Literele mari sunt piesele albului, cele mici sunt ale negrului.

Câteva cuvinte pe care le vei întâlni:

| Cuvântul | Ce înseamnă                                                                             |
| -------- | --------------------------------------------------------------------------------------- |
| rând     | un rând al tablei, numerotat de la 1 la 8 dinspre partea albului                        |
| coloană  | o coloană a tablei, de la `a` la `h`                                                    |
| șah      | un rege e atacat: o piesă a celeilalte părți l-ar putea lua la mutarea următoare        |
| șah mat  | regele e în șah și partea lui nu are nicio mutare care să-l salveze: partida e pierdută |
| pat      | partea la mutare nu e în șah, dar nu are nicio mutare: partida e remiză                 |

**Ca să încerci programul**, apasă Rulează, lipește tabla în caseta cu rezultatul, apoi tastează mutări ca `e2 e4`. Programul se oprește singur când se termină partida sau când tastezi `iesire`.

Construiește programul pas cu pas, într-un singur `Main.java`. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele joacă alte partide. Dacă trec toate, ai terminat proiectul.

## Tabla

Citește fiecare rând cu un `Scanner` (`nextLine()`) și împarte-l în cuvinte. Datele de intrare încep cu tabla: 8 rânduri, de la rândul 8 (partea negrului) în jos până la rândul 1, cu câte un caracter pentru fiecare pătrat.

Afișează tabla cu numerele rândurilor în stânga și literele coloanelor dedesubt, cu un spațiu între pătrate:

```text
8 t c n d r n c t
7 p p p p p p p p
6 . . . . . . . .
5 . . . . . . . .
4 . . . . . . . .
3 . . . . . . . .
2 P P P P P P P P
1 T C N D R N C T
  a b c d e f g h
```

`tabla` o afișează din nou oricând. Numele unui pătrat e coloana și rândul lui, ca `e2`. În tabloul tău, rândul 8 este linia 0, iar coloana `a` este coloana 0.

## Piesele sunt clase

Scrie o clasă abstractă `Piece`. Ea își știe culoarea, litera și numele și are o metodă abstractă: poate piesa să se mute de pe un pătrat pe altul pe această tablă? Apoi scrie câte o clasă pentru fiecare fel de piesă: `King`, `Queen`, `Rook`, `Bishop`, `Knight` și `Pawn`. Fiecare scrie metoda aceea în felul ei, după tabelul de mai sus.

Păstrează tabla ca `Piece[8][8]`, cu `null` pentru un pătrat gol, și fă fiecare piesă din litera ei.

## Mutări pe rând

Fiecare rând următor, până la `iesire` (afișează `La revedere`), este o mutare, ca `e2 e4`. Albul mută primul, apoi fiecare parte mută pe rând. Afișează o mutare care merge cu numărul ei și cu `...` după număr pentru mutările negrului:

```text
1. Alb: pion e2-e4
1... Negru: pion e7-e5
```

Refuză o mutare, iar același jucător mută din nou, când:

| Răspunsul                              | Când                                  |
| -------------------------------------- | ------------------------------------- |
| `Nu e un patrat: e9`                   | un pătrat nu e pe tablă               |
| `Nicio piesa pe e3`                    | nu e nicio piesă pe primul pătrat     |
| `Muta albul`                           | piesa e a celeilalte părți            |
| `Nu iti poti lua pionul`               | pe al doilea pătrat e o piesă de-a ta |
| `Nebunul nu poate muta de la f1 la f3` | piesa nu se mută așa                  |

Verifică-le în ordinea asta. Un rând care nu are două cuvinte afișează `Folosire: <de unde> <unde>, ca e2 e4`.

Ca să spui `Nebunul` sau `pionul`, dă-i fiecărei clase și numele cu articol, pe lângă numele simplu.

## Nimic în cale

Turnurile, nebunii și damele alunecă: fiecare pătrat dintre start și final trebuie să fie gol. Scrie asta o singură dată: o funcție ajutătoare care merge de la un pătrat spre celălalt câte un pas. Folosește-o în cele trei clase.

Să iei o piesă de pe pătratul final e în regulă, iar rândul spune asta: `4. Alb: dama h5-f7, ia pionul`.

`capturi` scrie ce a luat fiecare parte până acum, în ordine:

```text
Albul a luat: pion
Negrul a luat: nimic
```

## Pionii

Pionii au regulile lor:

- un pion se mută un pătrat înainte, pe un pătrat gol. Înainte înseamnă în sus pe tablă pentru alb și în jos pentru negru
- de pe primul lui rând (rândul 2 pentru alb, 7 pentru negru), se poate muta și două pătrate, când amândouă sunt goale
- ia o piesă doar pe diagonală, un pătrat înainte
- un pion care ajunge pe ultimul rând devine damă, iar rândul se termină cu `, devine dama`

## Șah

O mutare nu trebuie să-ți lase niciodată regele atacat. Fă mutarea pe tablă, apoi verifică dacă vreo piesă a celeilalte părți s-ar putea muta pe pătratul regelui tău. Dacă una ar putea, pune totul la loc și refuză: `Asa regele tau ramane in sah`. Un pion atacă doar pe diagonalele lui, așa că pentru întrebarea asta nu folosi mutarea lui obișnuită.

Când o mutare atacă regele celeilalte părți, rândul se termină cu `, sah!`.

## Sfârșitul partidei

După fiecare mutare, verifică dacă cealaltă parte mai are vreo mutare permisă: orice piesă, pe orice pătrat, pe care clasa ei o permite și care nu-i lasă regele în șah. Dacă nu are niciuna, partida s-a terminat. Rândul spune cum, apoi programul afișează ultima tablă și se oprește:

- în șah, fără nicio mutare: `, sah mat! Castiga albul`
- fără șah, dar fără nicio mutare: `, pat! E remiza`

```text
4. Alb: dama h5-f7, ia pionul, sah mat! Castiga albul
```

Acum copiii de la club pot vedea totul pe tablă, pătrat cu pătrat.
