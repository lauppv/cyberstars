```message
Omar: Dusty a trecut cu bine prin furtună! Dar seara au fost nori mici de praf, iar Dusty mi-a tot clipit. Aprins, stins, aprins, stins. Și țopăia ca un iepure: merge, stă, merge, stă. E un mesaj secret?
```

Niciun mesaj. E linia pe care ai tras-o. La lăsarea serii, lumina stă mult timp **aproape**
de 300. Fiecare norișor o împinge sub linie, apoi ea revine deasupra: 305, 296, 303, 298.
De fiecare dată, programul face exact ce i-ai spus. Are dreptate de fiecare dată și tot
arată caraghios.

O medie îmbunătățește lucrurile, dar nu destul. Un nor poate sta și zece secunde.

### După ce ai hotărât, așteaptă un motiv serios

Gândește-te la tine, seara. Aprinzi lampa când se întunecă. Un minut mai târziu se face un
pic mai multă lumină. Te ridici să o stingi? Nu. Aștepți până când e **clar** din nou
lumină.

Dusty poate face la fel cu două linii:

- sub 300: oprește-te și **aprinde** lumina
- peste 400: **stinge** lumina și mergi
- între ele: **lasă totul cum e**

Ultima linie e tot secretul. Între 300 și 400 nu există un singur răspuns corect. Depinde
de unde vii. Dacă era zi, tot zi este. Dacă era noapte, tot noapte este.

Asta se numește **histerezis**. Cuvântul e greu, iar ideea e ușoară: după ce te-ai
răzgândit o dată, ai nevoie de un motiv serios ca să te răzgândești înapoi.

Iată un radiator care face asta, cu numere dintr-o listă. Citește temperaturile și
urmărește deciziile:

```cpp run
int grade[] = {24, 21, 18, 20, 22, 21, 23, 20, 19};

void setup() {
  Serial.begin(9600);
  bool incalzire = false;

  for (int i = 0; i < 9; i++) {
    if (grade[i] < 19) {
      incalzire = true;
    } else if (grade[i] > 22) {
      incalzire = false;
    }
    Serial.print(grade[i]);
    Serial.println(incalzire ? " grade, incalzeste" : " grade, oprit");
  }
}

void loop() {
}
```

Uită-te la 21. Apare de două ori, o dată cu radiatorul oprit și o dată cu el pornit. Între
limite programul nu scrie nimic, așa că `incalzire` își păstrează valoarea veche.

### Cât de departe una de alta?

Pe cât de mare e perturbația. Dacă norii mișcă numărul cu 50, o distanță de 20 nu ajută.
Dacă distanța e prea mare, Dusty așteaptă până la amiază ca să meargă mai departe. Aici
norii schimbă numărul cu vreo 80, deci 100 e o distanță bună.

---

## Misiune: Gata cu țopăitul

Programul tău are deja gata funcția `mergi()` din Partea 3. Verifică lumina de vreo zece
ori pe secundă:

- Când citirea e sub **300**, oprește roțile și aprinde LED-ul.
- Când e peste **400**, stinge LED-ul și mergi cu `mergi(200, 200)`.
- Între ele, nu schimba nimic.

**Rezultat așteptat**

Seara, Dusty se oprește o singură dată și i se aprinde lumina. Dimineața, lumina se stinge
o singură dată și Dusty merge mai departe, orice ar face norii.

```found-in
Două limite țin mașinile liniștite, iar oamenii nici nu le observă.
- fridge: Frigiderul începe să răcească la o temperatură și se oprește la una mai mică.
- heater: Radiatorul dintr-o cameră funcționează la fel, altfel ar țăcăni toată ziua.
- fan: Ventilatorul unui calculator pornește la o temperatură și se oprește la una mai mică.
```
