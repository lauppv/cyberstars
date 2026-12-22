```message
Omar: Dusty așteaptă până apăs butonul. Bine. Dar ieri am fost la dentist, iar Dusty a stat acolo toată ziua, pe cea mai frumoasă vreme.
```

Un program care așteaptă ceva își face o promisiune: lucrul acela **va** veni. Butonul va fi
apăsat, ecoul se va întoarce, răspunsul va ajunge. De cele mai multe ori e adevărat. Iar
într-o zi un fir e slăbit sau Omar e la dentist.

### Cel mai periculos rând

Uită-te la acesta:

```cpp
while (digitalRead(BUTON) == HIGH) {
}
```

Așteaptă o apăsare, și face asta bine. Dar dacă apăsarea nu mai vine, programul stă pe
rândul acesta până se golește bateria. Nu apare niciun mesaj și nicio eroare. Din afară pare
mort.

Așa că întreabă-te la **fiecare** așteptare din programul tău: dacă nu se întâmplă
niciodată? Apoi pune-i o limită. Limita are un nume: **timeout**.

### Două ieșiri dintr-o așteptare

Acum așteptarea se poate termina în două feluri: s-a întâmplat sau a expirat timpul. Și de
obicei vrei să știi care dintre ele a fost:

```cpp run button 20s
#define BUTON 12

void setup() {
  pinMode(BUTON, INPUT_PULLUP);
  Serial.begin(9600);

  Serial.println("Repede! Apasa butonul in 3 secunde!");
  unsigned long inceput = millis();

  while (digitalRead(BUTON) == HIGH && millis() - inceput < 3000) {
  }

  if (digitalRead(BUTON) == LOW) {
    Serial.println("Ce repede esti!");
  } else {
    Serial.println("Prea incet.");
  }
}

void loop() {
}
```

Citește cu voce tare rândul cu `while`: „cât timp nu apasă nimeni **și** mai e timp,
așteaptă”. Dacă una dintre cele două nu mai e adevărată, așteptarea s-a terminat.

Cu o mașină de stări e și mai simplu. Starea are două ieșiri, deci primește două `if`-uri.

Ai întâlnit deja un timeout. `pulseIn` renunță singur după o secundă și întoarce 0. Oamenii
care l-au scris și-au pus aceeași întrebare.

### Și apoi?

O limită e doar jumătate din răspuns. Cealaltă jumătate e un plan: ce face Dusty când nu
vine nimeni? Încearcă din nou? Pleacă singur? Cheamă ajutor? Nu există o regulă pentru asta.
Depinde ce e mai rău: să aștepți prea mult sau să pornești prea devreme.

---

## Misiune: Porniți fără mine

Când se trezește, Dusty așteaptă butonul.

- Dacă cineva apasă în **cinci secunde**, trimite `Pornit de mana` și pornește imediat.
- Dacă nu apasă nimeni, trimite `Pornit singur` după cinci secunde și pornește și așa.

„Pornește” înseamnă: mergi înainte cu toată puterea timp de **două secunde**, apoi
oprește-te definitiv.

**Rezultat așteptat**

Apeși și pleacă imediat. Nu apeși și pleacă după cinci secunde. Nu pleacă niciodată de două
ori.

```found-in
Mașinile bune nu așteaptă la nesfârșit.
- lamp: Lumina de pe scară se stinge singură dacă nu mai apasă nimeni.
- phone: Un telefon se blochează singur când nu l-ai atins de ceva vreme.
- door: Un lift așteaptă oamenii câteva secunde, apoi închide ușile.
```
