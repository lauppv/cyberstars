```message
Omar: Am desenat o linie dreaptă pe hartă și i-am spus lui Dusty să meargă pe ea. Dusty a desenat o banană.
Ines: E un deal în dreapta. Îi împinge botul la vale.
```

Pe teren plat, putere egală în stânga și în dreapta înseamnă drept înainte. Pe o pantă, nu. Botul
alunecă la vale, câte puțin, tot timpul. Nu poți calcula asta dinainte, pentru că fiecare pantă e
altfel.

Dar Dusty știe acum încotro privește. Deci poate **observa** că a greșit și poate face ceva
împotriva greșelii.

### Cu cât greșesc?

Gândește-te cum mergi pe bicicletă. Nu ții ghidonul nemișcat și speri. Privești înainte, iar când
o iei spre stânga, virezi la dreapta. Puțin, dacă e puțin. Mai mult, dacă e mai mult. Faci asta
tot timpul și nici nu te gândești.

Pentru Dusty, asta înseamnă o scădere și o înmulțire:

> eroare = unde vreau să privesc - unde privesc
>
> virare = eroare \* tărie

Apoi aduni virarea la roțile din stânga și o scazi de la roțile din dreapta. Dacă eroarea e 0,
ambele părți primesc la fel, și Dusty merge drept. Dacă Dusty privește prea mult spre stânga, eroarea e
peste zero, partea stângă merge mai repede, și botul revine spre dreapta.

Niciun `if`. Stânga, dreapta, puțin, mult: toate într-o singură linie.

### Tot mai aproape

Uite ce se întâmplă când faci asta iar și iar:

```cpp run
float loc = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  float eroare = 100 - loc;
  loc = loc + eroare * 0.3;
  Serial.println(loc);
  delay(500);
}
```

Pași mari la început, mici la final. Se apropie tot mai mult de 100 și nu sare niciodată dincolo.
Schimbă `loc` în 300, și vine din cealaltă parte.

Inginerii îi spun **regulator P**. P-ul vine de la „proporțional”: cu cât greșești mai mult, cu
atât corectezi mai mult.

---

## Misiune: Gata cu bananele

Mergi drept înainte cu puterea **100**, tot timpul. Lângă tine e un deal care îți împinge botul
într-o parte. Dusty nu are voie să privească niciodată cu mai mult de **8 grade** în lateral.

Funcția care măsoară deriva e deja în programul tău. Apeleaz-o înainte să pornești.

**Rezultat așteptat**

Dusty trece de deal și privește tot drept înainte.

```found-in
Măsoară, compară, corectează: e una dintre cele mai utile idei din toată ingineria.
- car: Pilotul automat de viteză accelerează mai tare când mașina încetinește pe un deal.
- ship: Pilotul automat al unui vapor rotește cârma cu atât mai mult cu cât vaporul s-a abătut mai mult.
- drone: O dronă împinsă de vânt se înclină împotriva lui, exact atât cât trebuie.
```
