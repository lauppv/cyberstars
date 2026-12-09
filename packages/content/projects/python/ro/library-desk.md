Biblioteca de pe strada Teilor încă scrie totul într-un caiet de hârtie. Tu vei scrie programul pentru ghișeul ei. Bibliotecara tastează comenzi în el, iar el știe fiecare carte din bibliotecă, cine ce a împrumutat, când trebuie adusă înapoi fiecare carte și cine are de plătit pentru o carte adusă cu întârziere.

**Cum funcționează.** Mai întâi programul citește catalogul: lista tuturor cărților. Apoi bibliotecara tastează câte o comandă pe fiecare rând, iar programul răspunde la fiecare, până la comanda `iesire`.

Iată o vizită scurtă la ghișeu, așa cum o vezi în caseta cu rezultatul când rulezi un program terminat. Rândurile pe care le tastezi și răspunsurile programului vin unul după altul:

```text
3
B01|Morometii|Marin Preda|2
B02|Enigma Otiliei|George Calinescu|1
B03|Amintiri din copilarie|Ion Creanga|3
Carti incarcate: 3
imprumuta Ana B01 3
Ana a imprumutat "Morometii", de returnat in ziua 17
imprumuta Radu B02 4
Radu a imprumutat "Enigma Otiliei", de returnat in ziua 18
imprumuta Ana B02 5
Nu mai e niciun exemplar din "Enigma Otiliei"
imprumuta Ana B03 6
Ana a imprumutat "Amintiri din copilarie", de returnat in ziua 20
lista
B03 | Amintiri din copilarie de Ion Creanga | 2 din 3 pe raft
B02 | Enigma Otiliei de George Calinescu | 0 din 1 pe raft
B01 | Morometii de Marin Preda | 1 din 2 pe raft
returneaza Ana B01 10
Ana a returnat "Morometii"
membru Ana
Membru: Ana
Imprumuturi: 1
- Amintiri din copilarie, de returnat in ziua 20
Datoreaza: 0.00
iesire
La revedere
```

Toate comenzile, la un loc:

| Comanda                         | Ce face                                                 |
| ------------------------------- | ------------------------------------------------------- |
| `lista`                         | arată toate cărțile                                     |
| `cauta <cuvant>`                | arată cărțile care au acel cuvânt în titlu sau în autor |
| `imprumuta <membru> <id> <zi>`  | un membru ia o carte acasă                              |
| `returneaza <membru> <id> <zi>` | un membru aduce o carte înapoi                          |
| `plateste <membru> <suma>`      | un membru plătește bani pe care îi datorează            |
| `membru <nume>`                 | arată cărțile unui membru și cât datorează              |
| `raport <zi>`                   | raportul pe care bibliotecara îl citește la final de zi |
| `iesire`                        | oprește programul                                       |

Zilele sunt numere: ziua 1 este ziua în care s-a deschis biblioteca, ziua 2 este ziua următoare și așa mai departe. Un membru este o persoană cu permis de bibliotecă, numită printr-un singur cuvânt.

**Ca să încerci programul**, apasă Rulează și tastează rândurile în caseta cu rezultatul, sau lipește mai multe deodată. Se oprește singur la `iesire`.

Construiește programul pas cu pas, într-un singur fișier. Fiecare pas adaugă o comandă sau o regulă, iar comenzile de la pașii de dinainte merg în continuare. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele joacă o zi întreagă la bibliotecă. Dacă trec toate, ai terminat proiectul.

## Încarcă catalogul

Primul rând spune câte cărți sunt. Apoi vine câte un rând pentru fiecare carte, cu patru părți despărțite de `|`:

```text
3
B01|Morometii|Marin Preda|2
B02|Enigma Otiliei|George Calinescu|1
B03|Amintiri din copilarie|Ion Creanga|3
```

Părțile sunt ID-ul cărții, titlul ei, autorul și câte exemplare are biblioteca. Fiecare comandă numește o carte prin ID-ul ei, așa că păstrează cărțile într-un dicționar, cu ID-ul drept cheie.

După ce ai citit catalogul, afișează `Carti incarcate: 3` (cu numărul adevărat). Apoi citește comenzi, câte una pe rând, până când bibliotecara tastează `iesire`, și atunci afișează `La revedere`. Deocamdată nu face nimic pentru celelalte comenzi.

```text
Carti incarcate: 3
La revedere
```

## Afișează cărțile

`lista` afișează toate cărțile, ordonate după titlu, câte una pe rând: ID-ul, titlul, autorul și câte exemplare sunt pe raft din câte are biblioteca:

```text
B03 | Amintiri din copilarie de Ion Creanga | 3 din 3 pe raft
B02 | Enigma Otiliei de George Calinescu | 1 din 1 pe raft
B01 | Morometii de Marin Preda | 2 din 2 pe raft
```

Încă nimeni nu a împrumutat vreo carte, așa că toate exemplarele sunt pe raft. Dar păstrează separat cele două numere: de la pașii următori vor fi diferite.

## Caută în catalog

`cauta <cuvant>` afișează cărțile care au cuvântul în titlu sau în numele autorului, ordonate după titlu, în aceeași formă ca `lista`. Literele mici și mari nu contează: `cauta CREANGA`, `cauta creanga` și `cauta Creanga` găsesc aceleași cărți.

```text
cauta ma
B02 | Enigma Otiliei de George Calinescu | 1 din 1 pe raft
B01 | Morometii de Marin Preda | 2 din 2 pe raft
```

`ma` apare în Enig**ma** și în **Ma**rin, așa că se potrivesc două cărți. Când nu se potrivește nicio carte, afișează `Nicio carte nu se potriveste cu "ma"`, cu cuvântul așa cum a fost tastat.

## Împrumută o carte

`imprumuta <membru> <id> <zi>` îi dă unui membru un exemplar dintr-o carte. Un membru primește permis prima dată când împrumută. O carte trebuie adusă înapoi la 14 zile după ziua în care a fost împrumutată: aceasta este ziua ei de returnare.

```text
imprumuta Ana B01 3
Ana a imprumutat "Morometii", de returnat in ziua 17
```

Refuză, fără să schimbi nimic, când:

- nu există nicio carte cu acel ID: `Nu exista cartea cu ID-ul B09`
- nu a mai rămas niciun exemplar pe raft: `Nu mai e niciun exemplar din "Enigma Otiliei"`
- membrul are deja acea carte: `Ana are deja "Morometii"`
- membrul are deja 3 cărți: `Ana are deja 3 carti`

Verifică-le în ordinea asta și afișează doar primul răspuns care e adevărat.

## Returnează o carte

`returneaza <membru> <id> <zi>` pune un exemplar înapoi pe raft:

```text
returneaza Ana B01 10
Ana a returnat "Morometii"
```

Când nu există nicio carte cu acel ID, afișează `Nu exista cartea cu ID-ul B09`, la fel ca `imprumuta`. Când membrul nu are cartea, afișează `Ana nu are "Morometii"` și nu schimba nimic.

## Taxe de întârziere

O carte adusă după ziua ei de returnare costă 0.50 pentru fiecare zi de întârziere. Banii aceștia sunt taxa. Adaug-o la cât datorează membrul și spune-o când vine cartea înapoi, cu două cifre după punct:

```text
imprumuta Ana B01 3
Ana a imprumutat "Morometii", de returnat in ziua 17
returneaza Ana B01 20
Ana a returnat "Morometii" cu 3 zile intarziere, taxa 1.50
```

Pentru o singură zi, scrie `cu 1 zi intarziere`. În română, de la 20 în sus punem „de”: `cu 24 de zile intarziere`. Regula ține de ultimele două cifre: `101 zile`, dar `120 de zile` și `200 de zile`. O carte adusă în ziua ei de returnare sau mai devreme vine la timp și afișează rândul de la pasul trecut.

Un membru care datorează mai mult de 5.00 nu poate împrumuta până nu plătește. Verifică asta înaintea tuturor celorlalte reguli ale lui `imprumuta`:

```text
Ana datoreaza 6.00, intai plateste
```

`plateste <membru> <suma>` primește bani și afișează cât mai datorează membrul: `Ana a platit 2.00, mai datoreaza 4.00`. Nimeni nu poate plăti mai mult decât datorează: atunci afișează `Ana datoreaza doar 4.00` și nu lua nimic. Pentru un nume care nu a împrumutat niciodată o carte, afișează `Niciun membru cu numele Mihai`.

## Fișa membrului

`membru <nume>` arată ce are un membru. Cărțile lui sunt ordonate după ziua de returnare:

```text
membru Ana
Membru: Ana
Imprumuturi: 2
- Morometii, de returnat in ziua 17
- Amintiri din copilarie, de returnat in ziua 21
Datoreaza: 1.00
```

Un membru fără cărți arată `Imprumuturi: 0` și niciun rând sub el. Pentru un nume care nu a împrumutat niciodată o carte, afișează `Niciun membru cu numele Mihai`.

## Raportul de la final de zi

`raport <zi>` este ce citește bibliotecara înainte să închidă biblioteca:

```text
raport 20
Raport pentru ziua 20
Carti imprumutate: 4
Cu intarziere: Ioana - Morometii (3 zile)
Cu intarziere: Radu - Enigma Otiliei (2 zile)
Cu intarziere: Radu - Morometii (4 zile)
Cea mai imprumutata: Morometii (de 3 ori)
Taxe datorate: 1.50
```

- **Carti imprumutate**: câte exemplare nu sunt pe raft
- **Cu intarziere**: câte un rând pentru fiecare carte întârziată, adică ziua ei de returnare este înaintea zilei raportului. Ordonează-le după membru, apoi după titlu. Fără cărți întârziate, afișează `Cu intarziere: niciuna`. Zilele se scriu ca la taxe: `1 zi`, `3 zile`, `24 de zile`
- **Cea mai imprumutata**: cartea împrumutată de cele mai multe ori de la început, numărând fiecare `imprumuta` care a reușit. Dacă două cărți sunt la egalitate, ia titlul care vine primul de la A la Z. Înainte să fie împrumutată vreo carte, afișează `Cea mai imprumutata: niciuna`. Scrie `(o data)` pentru o dată, `(de 3 ori)` pentru mai multe și, de la 20 în sus, `(de 20 de ori)`
- **Taxe datorate**: toți banii pe care toți membrii îi mai datorează

## Date greșite

O bibliotecară adevărată mai greșește când tastează. Programul tău nu trebuie să se oprească niciodată cu o eroare, orice s-ar tasta:

- un rând gol: nu afișa nimic și mergi mai departe
- o comandă pe care programul nu o știe: `Comanda necunoscuta: imprumta`
- o comandă cunoscută cu un număr greșit de cuvinte: afișează cum se folosește, de exemplu `Folosire: imprumuta <membru> <id> <zi>`. Celelalte comenzi folosesc `Folosire: cauta <cuvant>`, `Folosire: returneaza <membru> <id> <zi>`, `Folosire: plateste <membru> <suma>`, `Folosire: membru <nume>` și `Folosire: raport <zi>`
- o zi care nu e număr întreg sau o sumă care nu e număr: afișează același rând `Folosire:`

Pune `try` / `except` în jurul unei conversii care poate eșua, ca `int(zi)`, în loc să verifici singur fiecare caracter.
