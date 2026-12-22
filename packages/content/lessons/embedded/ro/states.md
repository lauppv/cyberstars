```message
Omar: Când apăs butonul prima dată, Dusty ar trebui să pornească. După ce a ajuns, pot să apăs cât vreau, el ar trebui să rămână pe loc. Deci același buton înseamnă lucruri diferite?
```

Da. Știi asta din viață. Același buton verde de pe telefon înseamnă „răspunde” când sună și
„apelează” când nu sună. Ce face un buton depinde de situație.

Ai putea rezolva cu variabile: `pornit`, `ajuns`, `asteapta`. Dar în curând ai cinci și
nimeni nu mai știe dacă `pornit` și `asteapta` pot fi adevărate amândouă.

### Stări

Iată o cale mai curată. Scrie pe hârtie situațiile în care poate fi Dusty. Acestea sunt
**stările** lui, iar el e mereu în exact una dintre ele. Apoi scrie ce îl face să treacă
dintr-una în următoarea:

```text
ASTEAPTA  --- buton apasat --->  MERGE  --- stanca e aproape --->  AJUNS
```

Desenul acesta mic e tot programul. Programatorii îi spun **mașină de stări** și chiar o
desenează întâi pe hârtie. Codul doar scrie ce spune desenul.

În C le dai stărilor nume cu `enum`. Cipul vede 0, 1, 2, iar tu vezi cuvinte. Iar `switch`
sare la partea de cod a stării în care ești:

```cpp run button led 20s
#define BUTON 12
#define LED 13

enum Stare { INCHIS, DESCHIS };
Stare stare = INCHIS;

void setup() {
  pinMode(BUTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  switch (stare) {
    case INCHIS:
      digitalWrite(LED, LOW);
      if (digitalRead(BUTON) == LOW) {
        Serial.println("Cineva deschide usa");
        stare = DESCHIS;
      }
      break;

    case DESCHIS:
      digitalWrite(LED, HIGH);
      if (digitalRead(BUTON) == HIGH) {
        Serial.println("Usa se inchide");
        stare = INCHIS;
      }
      break;
  }
  delay(20);
}
```

Acesta e un frigider. E închis sau e deschis, iar lumina ține de una dintre cele două stări.
Ține apăsat butonul și ușa e deschisă.

### Cum se citește

Fiecare `case` răspunde la două întrebări: **ce fac în starea asta?** și **ce mă scoate din
ea?** În `INCHIS`, nimeni nu întreabă dacă se închide ușa, pentru că e deja închisă. Fiecare
stare își vede doar de treburile ei. De aceea lucrurile rămân simple și când programul
crește.

`break`-ul de la sfârșitul fiecărei părți e important. El spune: starea asta s-a terminat,
ieși din `switch`. Vei vedea în curând ce se întâmplă fără el.

---

## Misiune: Așteaptă, mergi, ajungi

Dusty are trei stări:

- **așteaptă**: stă pe loc, iar LED-ul e stins. O apăsare a butonului îl pornește.
- **merge**: merge înainte cu puterea 150. Când o stâncă e mai aproape de 40 de centimetri,
  a ajuns.
- **ajuns**: stă pe loc, iar LED-ul e aprins. Acum butonul nu mai face nimic.

**Rezultat așteptat**

Nimic nu se mișcă până nu apeși. Dusty merge până la stâncă, se oprește și își aprinde
lumina. Apeși din nou, iar el rămâne unde e.

```found-in
Când știi ce să cauți, vezi stări în orice mașinărie.
- washing-machine: Umple, spală, golește, stoarce, gata. Una după alta.
- phone: Sună, vorbești, așteaptă. Același buton face lucruri diferite.
- lamp: Semaforul are patru stări, iar ordinea nu se schimbă niciodată.
```
