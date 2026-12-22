```message
Ines: Am pus cele două limite ale tale în programul meu și a ieșit mai rău! Înainte, Dusty țopăia când venea un nor. Acum tremură pe loc chiar și când nu se întâmplă absolut nimic: stă, merge, stă, merge, iar lumina clipește odată cu el.
```

Interesant. Două limite ar trebui să îl facă pe Dusty mai liniștit. La Ines, Dusty e mai
nervos decât cu una singură. Ideea e aceeași, numerele sunt aceleași, iar rezultatul e pe
dos.

### Joacă rolul cipului

Când nu vezi greșeala, nu te holba la cod. Joacă-l. Ia o hârtie, alege o valoare și treci
prin program linie cu linie, cum face cipul. Notează ce ține fiecare variabilă. Nu sări
peste o linie pentru că „știi” ce face.

Ce valoare să alegi? Nu 100 și nici 900, acolo totul e clar. Alege locul unde e problema.
Dusty tremură la lăsarea serii, deci ia ceva între cele două limite, de exemplu 350.

Joacă două ture din `loop()`. Începe cu lumina stinsă. Ce face programul în prima tură?
Dar în a doua, când lumina e aprinsă?

Iată un program care se joacă cu alte numere. E și el nervos:

```cpp run
bool deschis = false;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int nivel = 50;
  if (deschis && nivel > 40) {
    deschis = false;
  } else if (!deschis && nivel < 60) {
    deschis = true;
  }
  Serial.println(deschis ? "deschis" : "inchis");
  delay(400);
}
```

Nivelul nu se schimbă niciodată, e mereu 50. Și totuși ușa se deschide și se închide la
nesfârșit. Regula de închidere e adevărată, iar regula de deschidere e și ea adevărată.
Orice ar face ușa, există o regulă care vrea altceva.

### Ce ar trebui să fie adevărat între limite?

Spune-o cu voce tare: între cele două limite, **nicio** regulă nu ar trebui să fie
adevărată. Nici cea care aprinde, nici cea care stinge. Verifică asta cu ambele linii din
programul tău și cu valoarea 350.

---

## Misiune: Liniștește-l

Acesta e programul lui Ines. Sub 300, Dusty ar trebui să se oprească și să își aprindă
LED-ul. Peste 400 ar trebui să stingă LED-ul și să meargă. Între ele nu ar trebui să se
schimbe nimic. Găsește ce e greșit și repară.

**Rezultat așteptat**

Dusty merge liniștit cât se lasă seara. Când se întunecă, se oprește o singură dată, i se
aprinde lumina, și rămâne așa. Când lumina nu se schimbă, nimic nu clipește și nimic nu
tremură.

```found-in
Aceeași problemă apare oriunde două reguli se bat între ele.
- door: O ușă care se tot deschide și se închide are adesea doi senzori care nu sunt de acord.
- heater: Un radiator și un aparat de răcit cu limite prost alese pot merge amândouă deodată, degeaba.
```
