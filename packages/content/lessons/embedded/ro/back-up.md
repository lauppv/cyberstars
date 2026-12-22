```message
Omar: Superb! Acum adu-l înapoi, te rog. Vreau ca Dusty să facă o poză unei pietre din fața lui și apoi să se întoarcă în același loc.
```

Înainte știi deja să mergi. Ca să te întorci, rotești tot roverul? Nu e nevoie. Dusty poate merge
pur și simplu cu spatele, ca o mașină care iese dintr-un loc de parcare.

### Pinul de direcție

Ca să mergi înapoi, schimbi un singur lucru: pinii de direcție trec pe `LOW`. Pinii de viteză
lucrează ca înainte: HIGH ca să meargă și LOW ca să se oprească.

Exemplul acesta îl leagănă puțin pe Dusty în față și în spate, cum ai scoate o mașină împotmolită în
nisip:

```cpp run motors
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

void pleaca(int directie) {
  digitalWrite(DIR_STANGA, directie);
  digitalWrite(DIR_DREAPTA, directie);
  digitalWrite(VITEZA_STANGA, HIGH);
  digitalWrite(VITEZA_DREAPTA, HIGH);
}

void opreste() {
  digitalWrite(VITEZA_STANGA, LOW);
  digitalWrite(VITEZA_DREAPTA, LOW);
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
}

void loop() {
  pleaca(HIGH);
  delay(400);
  opreste();
  delay(300);
  pleaca(LOW);
  delay(400);
  opreste();
  delay(300);
}
```

### De ce oprirea scurtă?

Între „înainte” și „înapoi”, programul se oprește o clipă. Dacă nu s-ar opri? Roțile se învârt
repede într-un sens și deodată li se spune să se învârtă în celălalt. E ca și cum ai băga mașina în
marșarier pe autostradă. Motorul trage mult curent, roțile dințate primesc o lovitură puternică și,
mai devreme sau mai târziu, se rupe ceva. Dusty e departe de orice atelier, așa că le dăm roților
timp să se oprească.

Și oprirea durează. Când pui viteza pe LOW, Dusty mai merge puțin din inerție, ca o bicicletă. Ajung
câteva zecimi de secundă.

### Același timp, același drum

Dacă Dusty merge un timp înainte, cât trebuie să meargă înapoi ca să ajungă acasă? La aceeași
viteză, același timp. În lumea reală nu iese exact, pentru că o roată poate aluneca în nisip. Mai
târziu în curs o să măsori drumul chiar cu roțile. Deocamdată, timpul e destul de bun.

---

## Misiune: Poză și înapoi

Mergi înainte la viteză maximă **o secundă și jumătate**, oprește-te **o jumătate de secundă**, ca
poza să iasă clară, și mergi înapoi până în locul de unde ai plecat. Apoi rămâi acolo.

**Rezultat așteptat**

Dusty merge înainte puțin mai mult de un metru, așteaptă și se întoarce.

```found-in
Să mergi într-un sens și apoi în celălalt e tot ce fac multe mașini.
- door: O ușă glisantă se deschide, așteaptă și se închide la loc.
- washing-machine: O mașină de spălat se oprește o clipă înainte ca tamburul să se învârtă invers.
- construction: Un lift urcă, se oprește și coboară cu același motor.
```
