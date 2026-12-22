```message
Ines: Azi-noapte o furtună de praf a tăiat semnalul o vreme. Acum lumina clipește din nou, dar nu știu cât am pierdut. Ar putea Dusty să își numeroteze bătăile de inimă?
Omar: Iar numărătoarea poate face și o treabă. Următoarea stâncă e la patru secunde de mers. Dusty ar putea să meargă, să numere și să se oprească la timp.
```

Dacă fiecare bătaie de inimă are un număr, o gaură se găsește ușor. După 41 vine 57? Atunci 15
s-au pierdut în furtună.

Deci Dusty trebuie să numere. Pare ușor, dar e o capcană aici. Rulează asta:

```cpp run
void setup() {
  Serial.begin(9600);
}

void loop() {
  int poza = 0;
  poza = poza + 1;
  Serial.print("Poza ");
  Serial.println(poza);
  delay(1000);
}
```

Poza 1, Poza 1, Poza 1. De ce nu numără?

### Unde trăiește o variabilă

`poza` este creată **în interiorul** lui `loop()`. Când `loop()` se termină, tot ce s-a creat în
ea se aruncă. O clipă mai târziu, `loop()` pornește din nou și face o `poza` nouă, iar cea nouă
e 0. Dusty numără până la unu, uită și numără iar până la unu.

O variabilă creată **în afara** tuturor funcțiilor trăiește cât timp rulează programul.
`loop()` se poate termina de o mie de ori, iar valoarea e tot acolo. În C, asta este o variabilă
**globală**.

```cpp run
int poza = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  poza = poza + 1;
  Serial.print("Poza ");
  Serial.println(poza);
  delay(1000);
}
```

Singura schimbare e locul primei linii. Acum `int poza = 0;` rulează o singură dată, la
început, iar după aceea fiecare tură prin `loop()` găsește acolo numărul lăsat de tura trecută.

Poate ai auzit că pe calculator variabilele globale sunt rele. Pe un cip mic sunt normale.
`loop()` se termină tot timpul, așa că tot ce trebuie să țină minte trăiește în afara ei: o
numărătoare, ultima citire, în ce sens mergea roverul.

Iar când numărătoarea hotărăște ceva, uitarea e mai rea decât un număr greșit. Un Dusty care
trebuie să se oprească la 5, dar o ia de la 1 la fiecare tură, nu ajunge niciodată la 5. Nu se
oprește niciodată.

Poți scrie și `poza++`, care înseamnă același lucru ca `poza = poza + 1`.

---

## Misiune: Bătăi numerotate

`setup()` apelează deja `inainte()`, deci Dusty pleacă de la început. Fă-i lumina să clipească
o dată pe secundă și numerotează fiecare clipire. Imediat ce se aprinde lumina, trimite rândul
ei, începând de la 1:

```text
Bataia 1
Bataia 2
Bataia 3
```

La fiecare bătaie, lumina stă aprinsă 200 de milisecunde. Folosește 9600 baud.

Când începe bătaia 5, Dusty se oprește cu `opreste()`, în fața stâncii. Lumina și numerele
continuă. Funcțiile pentru roți din primele lecții sunt la sfârșitul programului tău.

**Rezultat așteptat**

O clipire scurtă în fiecare secundă și, odată cu ea, un rând nou cu numărul următor. Dusty
merge patru bătăi, se oprește la „Bataia 5” și rămâne acolo.

```found-in
Număratul e una dintre primele treburi pe care le primește orice aparat.
- car: O mașină numără fiecare rotire a roților, ca să știe câți kilometri a făcut în total.
- printer: O imprimantă își numără paginile, ca să știe când are nevoie de o verificare.
- washing-machine: O mașină de spălat numără rotirile tamburului.
```
