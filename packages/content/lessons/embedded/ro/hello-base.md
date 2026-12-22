```message
Omar: Superbă poza cu stânca! Dar o bătaie de inimă nu îmi spune mare lucru. Îi e cald lui Dusty? A aterizat pe roți? Poate să ne trimită cuvinte?
Ines: Are un radio. Dar acum stă chiar în fața stâncii, iar stânca e între Dusty și stația noastră. Un radio nu poate vorbi prin piatră. Trebuie să iasă mai întâi din umbra stâncii, cu spatele.
```

O lumină poate fi doar aprinsă sau stinsă. Pentru cuvinte și numere, Dusty are un radio, iar
cipul vorbește cu el prin doi pini, pe care îi vezi aici:

```wiring
1 -> RX
0 <- TX
```

Cipul trimite pe pinul 1 și ascultă pe pinul 0. Acasă, pe biroul tău, ar fi la fel: placa și-ar
trimite cuvintele la calculatorul tău prin cablul USB.

### Literă după literă

Cum trimiți un cuvânt printr-un singur fir? Bucată cu bucată. Fiecare literă e un număr mic,
iar cipul trimite numărul acela bit cu bit, HIGH sau LOW, foarte repede. Felul ăsta de a vorbi
se numește **serial**: un lucru după altul, în șir.

Cele două părți trebuie să se înțeleagă asupra vitezei, altfel cealaltă citește prostii.
Viteza se numește **baud rate** și spune câți biți trec prin fir într-o secundă. Una foarte
folosită este 9600. Asta înseamnă cam 960 de litere pe secundă.

Nu trebuie să trimiți tu biții. `Serial` face asta pentru tine:

```cpp run
void setup() {
  Serial.begin(9600);
  Serial.println("Proba de radio");
  Serial.println("Unu, doi, trei");
}

void loop() {
}
```

Rulează și vei vedea cele două rânduri apărând sub cod, în **monitorul serial**. Asta citește
baza. Acum, linie cu linie:

- `Serial.begin(9600)` pornește legătura cu radioul și stabilește viteza. Stă în `setup()`, o
  singură dată, înainte să trimiți ceva.
- `Serial.println("...")` trimite textul și apoi trece pe un rând nou. `ln` de la sfârșit vine
  de la „line”, adică rând.

Două linii de cod care merită câte o întrebare. Ce se întâmplă dacă uiți de `Serial.begin`?
Încearcă: scoate linia aceea și rulează din nou exemplul. Programul merge, nu e nicio eroare și
nu ajunge nicio literă. Radioul nu a fost pornit niciodată. Când baza nu primește nimic, caută
mai întâi linia asta.

Și dacă pui `println` în `loop()`? Încearcă și asta. Primești aceleași cuvinte iar și iar, cât
de repede le poate duce firul. Ce vrei să spui o singură dată își are locul în `setup()`.

La fel e și cu roțile. Un drum pe care îl vrei o singură dată stă tot în `setup()`. În
`loop()`, Dusty ar merge, s-ar opri cât ai clipi și ar merge din nou, la nesfârșit.

---

## Misiune: Primele cuvinte

Mai întâi, ieși din umbra stâncii: Dusty dă înapoi **două secunde**, apoi se oprește. Știi deja
cum să mergi un anumit timp: pornești roțile, aștepți, le oprești. Funcțiile pentru roți din
primele lecții sunt la sfârșitul programului tău. La câțiva metri în spatele lui Dusty e altă
stâncă, așa că două secunde sunt de ajuns.

Apoi trimite primul mesaj al lui Dusty, la 9600 baud, o singură dată:

```text
Alo, baza. Aici Dusty.
```

Fiecare semn contează: literele mari, virgula și punctul de la sfârșitul fiecărei propoziții.

**Rezultat așteptat**

Dusty se îndepărtează de stâncă și se oprește. Monitorul serial arată mesajul o singură dată,
pe un rând al lui.

```found-in
Serialul e unul dintre cele mai vechi moduri în care vorbesc aparatele și încă e peste tot.
- printer: Imprimanta care îți scoate bonul la magazin își primește adesea textul pe serial.
- satellite: Un receptor GPS îți trimite poziția ca rânduri de text, multe la 9600 baud.
- router: Inginerii vorbesc cu un router de internet stricat printr-o linie serială din el.
```
