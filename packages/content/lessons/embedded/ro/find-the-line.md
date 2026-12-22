```message
Ines: Ultima misiune ne-a lăsat un drum. Mă rog, e o linie închisă la culoare pe sol, de la locul de aterizare până la stație. Dacă Dusty o găsește, trebuie doar s-o urmeze.
```

Sub botul lui Dusty e un senzor nou. Se uită drept în jos, la o pată cât o monedă.

```wiring
A3 <- OUT
```

Cum vede o linie? Are o lampă mică și un senzor de lumină, unul lângă altul. Lampa luminează solul,
iar senzorul de lumină măsoară cât se întoarce. Nisipul deschis la culoare trimite înapoi multă
lumină. O linie închisă la culoare o înghite.

Îl citești cu `analogRead`, ca pe senzorul de lumină. Acesta dă un număr **mic** pe nisip și unul
**mare** pe linia închisă. Undeva între ele e granița ta.

### Ce graniță?

Nu ghici, măsoară. Pune senzorul pe nisip și notează numărul. Pune-l pe linie și notează-l și pe
acela. Granița vine la mijloc.

```cpp
Serial.println(analogRead(A3));
```

Ines a făcut asta în atelier. Pe nisip a citit cam 82, iar pe linie cam 942, fiecare cu puțin
zgomot. Deci granița e pe la 512, departe de amândouă. Zgomotul nu poate ajunge la ea.

### Uită-te des

Linia e lată de **10 centimetri**. Dusty parcurge 35 de centimetri într-o secundă cu puterea 100.
Deci senzorul e deasupra liniei mai puțin de o treime de secundă. Dacă programul tău se uită doar
la fiecare jumătate de secundă, poate trece direct peste linie fără să afle vreodată.

Li se întâmplă și roboților adevărați. Uită-te cât de des poți și nu pune niciun `delay` în cale.

Iar când ai văzut-o, oprește imediat. Dusty mai merge din inerție vreo 6 centimetri. Deci senzorul
ajunge tot deasupra liniei, dacă nu pierzi timpul.

---

## Misiune: Uite-o!

Mergi înainte cu puterea **100**. Când senzorul vede linia închisă, oprește-te și rămâi acolo.
Apoi trimite `Am gasit-o` o singură dată.

Nu știi cât de departe e linia.

**Rezultat așteptat**

Dusty merge pe nisip și se oprește cu botul pe linie.

```found-in
O lampă și un senzor de lumină, unul lângă altul: perechea asta e peste tot.
- printer: O imprimantă vede cu ea dacă e hârtie în tavă.
- robot: Un robot aspirator se uită cu ea în jos, ca să nu cadă pe scări.
- washing-machine: O mașină de spălat vede cu ea prin apă și știe cât e de murdară.
```
