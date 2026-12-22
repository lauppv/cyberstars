```message
Omar: Dusty e acum pe panta cea lungă. Merge drept. Dar privește mereu cu cinci grade spre stânga, tot drumul. Nu e mult. Doar că, după o sută de metri, sunt la nouă metri de linia mea.
```

Ai construit un regulator bun, și nu e stricat. Pur și simplu nu poate mai mult. De ce?

### Ultima bucățică nu ajunge niciodată

Panta împinge botul spre stânga tot timpul. Ca să țină piept, Dusty trebuie să vireze la dreapta
tot timpul. Dar regulatorul tău virează doar când **există** o eroare. Fără eroare, fără virare.
Așa că își găsește un loc la mijloc: greșit cu câteva grade, exact cât să împingă înapoi la fel
de tare ca dealul.

Poți mări tăria. Atunci eroarea scade, dar nu dispare niciodată. Și la un moment dat Dusty începe
să tremure.

### Îți pierzi răbdarea

Împingi un cărucior greu de cumpărături. Nu se mișcă. Ce faci? Nu împingi la nesfârșit la fel de
tare. Aștepți o secundă, apoi împingi ceva mai tare. Și încă puțin, până pornește.

Și Dusty își poate pierde răbdarea. Își **adună** eroarea, tot timpul. O eroare mică ce ține mult
devine o sumă mare. Iar suma asta ajută la virare:

> suma = suma + eroare \* cât timp a trecut de data trecută
>
> virare = eroare \* tărie + suma \* răbdare

Când eroarea ajunge în sfârșit la 0, suma nu mai crește. Dar își păstrează valoarea și ține piept
dealului de una singură.

Aici ceva împinge cu 5 la fiecare pas, ca dealul. Uită-te unde se oprește:

```cpp run
#define TARIE 0.2
#define RABDARE 0

float loc = 0;
float suma = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  float eroare = 100 - loc;
  suma = suma + eroare;
  loc = loc + eroare * TARIE + suma * RABDARE - 5;
  Serial.println(loc);
  delay(200);
}
```

Vrea să ajungă la 100 și rămâne la 75. Acum schimbă `RABDARE` în 0.02.

### Cum se numește

Acesta e un **regulator PI**. I-ul vine de la „integral”, un cuvânt care înseamnă să aduni multe
bucăți mici. Ai făcut-o cu viteza de rotire, ca să afli direcția. Acum o faci cu eroarea.

La început păstrează suma slabă. Dacă e prea puternică, și ea îl face pe Dusty să se legene.

---

## Misiune: Nici măcar două grade

Panta e lungă și împinge tot timpul. Mergi drept înainte cu puterea **100**. De la **secunda 8**
încolo, Dusty nu are voie să privească cu mai mult de **2 grade** în lateral.

Verifică de cel puțin douăzeci de ori pe secundă.

**Rezultat așteptat**

La început Dusty privește puțin în lateral. Apoi se îndreaptă și rămâne drept.

```found-in
Erorile mici care nu pleacă le găsești dacă le aduni.
- heater: Un calorifer bun ajunge la 21 de grade, nu doar la 20,5, chiar și într-o zi rece.
- car: Pe un deal lung, pilotul automat de viteză ține 100, nu 97.
- drone: Într-un vânt constant, o dronă stă deasupra locului ei, nu la un metru alături.
```
