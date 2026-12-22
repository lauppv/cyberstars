```message
Ines: I-am spus lui Dusty: privește la 40 de grade spre dreapta, dar așteaptă până apăs butonul. M-a sunat cineva. Când am apăsat butonul, s-a rotit, a trecut de 40 și a tot continuat. A trebuit să sar din calea lui.
```

Dusty nu era supărat. Dar într-un fel își pierduse răbdarea, și asta l-ai învățat chiar tu.

### Ce a făcut cât a așteptat?

Ținta lui era 40 de grade. El stătea la 0. Deci eroarea era 40. Motoarele erau oprite, așa că
nimic nu putea schimba asta. Iar suma? Și-a făcut treaba, ca întotdeauna. 40, și iar 40, și iar 40.
După câteva secunde era uriașă.

Apoi a venit butonul. Motoarele au primit tot ce se adunase. Dusty a zburat dincolo de țintă.
Acum eroarea era în partea cealaltă, deci suma scădea. Dar încet, pas cu pas, de pe un munte foarte
înalt. Până să ajungă iar mică, Dusty s-a tot rotit.

E ca un elastic. Dacă îl întinzi și nu îi poți da drumul, el nu uită. Inginerii îi spun **windup**.

```cpp run
float suma = 0;

void setup() {
  Serial.begin(9600);
  for (int i = 0; i < 1000; i++) {
    suma = suma + 40 * 0.02;
  }
  Serial.print("Dupa 20 de secunde de asteptare: ");
  Serial.println(suma);

  int ture = 0;
  while (suma > 0) {
    suma = suma - 10 * 0.02;
    ture++;
  }
  Serial.print("Ture pana cand dispare: ");
  Serial.println(ture);
}

void loop() {
}
```

O eroare de 10 în partea cealaltă are nevoie de 4.000 de ture, adică 80 de secunde, ca să ia totul
înapoi.

### Suma are nevoie de pereți

Cât de mare trebuie să fie vreodată suma? Doar cât să țină piept unui deal. Știi asta din lecția
trecută, și nu era un număr mare. Deci poate să crească până acolo și nu mai departe.

Există o funcție care ține un număr între doi pereți. O folosești de la primul tău drum.

Și mai e o idee bună: dacă motoarele sunt oprite, nu aduna nimic. Amândouă sunt corecte.

---

## Misiune: Dă drumul elasticului

Programul acesta așteaptă butonul. Apoi se rotește la 40 de grade și rămâne acolo. Dacă butonul
vine imediat, totul e bine. Dacă vine târziu, Dusty se rotește mult prea mult. Găsește locul în
care suma crește la nesfârșit și oprește-o.

**Rezultat așteptat**

Oricât ar vorbi Ines la telefon, Dusty se rotește la 40 de grade și rămâne acolo.

```found-in
Windup-ul apare oriunde o mașină vrea ceva ce încă nu poate obține.
- heater: Un calorifer dintr-o cameră cu geamul deschis adună ore întregi, iar apoi se face prea cald.
- car: Pilotul automat de viteză își uită suma când apeși frâna.
```
