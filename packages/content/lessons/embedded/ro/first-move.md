```message
Omar: Gata cu funcțiile împrumutate! Azi îl conduci tu pe Dusty.
Ines: Poartă-te frumos cu el. E singurul pe care îl avem acolo sus.
```

Dusty are șase roți, câte trei pe fiecare parte. Cele trei roți de pe o parte se învârt mereu
împreună, deci programul tău are de condus doar două lucruri: partea stângă și partea dreaptă.

### Două întrebări pentru un motor

Când vorbești cu un motor, răspunzi la două întrebări. Încotro? Și cât de repede? Așa că fiecare
parte are doi pini:

```wiring
4 -> DIR
5 -> SPEED
7 -> DIR
6 -> SPEED
```

- `DIR` este direcția. `HIGH` înseamnă înainte, `LOW` înseamnă înapoi.
- `SPEED` este puterea. `HIGH` înseamnă viteză maximă, `LOW` înseamnă stop.

Un motor are nevoie de mult mai mult curent decât poate da un pin. Dacă l-ai lega direct la cip,
cipul s-ar arde. Așa că între ei stă altă piesă, un **driver de motor**. Pinii tăi doar îi spun ce
să facă, iar driverul îi dă motorului curent din baterie. E ca întrerupătorul de pe perete: degetul
tău e slab, dar poate aprinde o lampă mare.

Hai să încercăm o singură parte, timp de o secundă:

```cpp run motors
#define DIR_STANGA 4
#define VITEZA_STANGA 5

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);

  digitalWrite(DIR_STANGA, HIGH);
  digitalWrite(VITEZA_STANGA, HIGH);
  delay(1000);
  digitalWrite(VITEZA_STANGA, LOW);
}

void loop() {
}
```

Dusty se întoarce spre dreapta. Sigur că da: roțile din stânga împing, iar cele din dreapta nu. Dacă
ai tras vreodată o valiză cu o roată stricată, știi cum e.

### Un motor merge mai departe

Uită-te la ultima linie din `setup()`. E cea mai importantă. Un motor e ca lumina: rămâne cum l-ai
lăsat. `delay(1000)` nu înseamnă „mergi o secundă”. Înseamnă „așteaptă o secundă”, iar roțile se
învârt între timp. Dacă uiți să le oprești, Dusty merge până dă de o stâncă sau până i se termină
bateria. Scoate linia aceea și vezi.

Alege direcția înainte de viteză. Atunci chiar de la prima rotire roțile merg în sensul bun.

---

## Misiune: Două secunde înainte

Fă ambele părți să meargă înainte la viteză maximă timp de **două secunde**. Apoi oprește-le.

Ai de pregătit patru pini, iar numele lor sunt deja în program.

**Rezultat așteptat**

Dusty merge drept înainte, puțin sub doi metri, și se oprește.

```found-in
Un cip mic, un driver de motor, un motor: trioul acesta e în multe lucruri care se mișcă.
- washing-machine: Cipul dintr-o mașină de spălat rotește tamburul într-un sens, apoi în celălalt.
- printer: Motoarele dintr-o imprimantă trag hârtia înăuntru și plimbă cerneala dintr-o parte în alta.
- toy: O mașinuță cu telecomandă are aceleași două întrebări: încotro și cât de repede.
```
