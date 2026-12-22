```message
Omar: Am găsit-o! Acum mergi pe ea. Cât de greu poate fi?
```

Mai greu decât pare. Senzorul vede o singură pată mică. Dacă pata e pe linie, Dusty știe: sunt pe
linie. Dacă nu e, Dusty știe: am ieșit de pe linie. Dar în ce **parte**? În stânga și în dreapta
liniei, nisipul arată la fel.

### Nu urma linia

Încearcă asta pe un hol întunecat. Vrei să mergi drept, dar nu vezi podeaua. Ce faci? Pui o mână pe
perete și mergi de-a lungul lui. Dacă nu simți peretele, te miști spre el. Dacă e prea aproape, te
îndepărtezi.

Dusty face la fel. Nu urmează linia, ci **marginea ei din dreapta**:

```text
         nisip | LINIE | nisip
                       ^
                      aici
```

- Văd linia. Atunci sunt prea la stânga. Virez la dreapta, ca să mă îndepărtez de ea.
- Văd nisip. Atunci sunt prea la dreapta. Virez la stânga, înapoi spre ea.

Dintr-odată ajunge un singur senzor. Există doar două răspunsuri, și pentru fiecare știi ce ai de
făcut.

```cpp run led button
#define LED 13
#define BUTON 12

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BUTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  if (digitalRead(BUTON) == LOW) {
    digitalWrite(LED, HIGH);
    Serial.println("perete: departeaza-te");
  } else {
    digitalWrite(LED, LOW);
    Serial.println("niciun perete: apropie-te");
  }
  delay(300);
}
```

Joacă rolul mâinii de pe holul întunecat: butonul e peretele. Uită-te la monitor în timp ce apeși
și dai drumul. Nu ești niciodată „bine”. Ești mereu puțin prea aproape sau puțin prea departe, și
treci de la una la alta. Așa ajungi la capătul holului.

### Cum virezi în timp ce mergi?

Dă-i unei părți mai multă putere decât celeilalte. Dacă o parte stă complet pe loc, Dusty virează
strâns și aproape că nu înaintează. Dacă amândouă sunt aproape la fel, face o curbă largă. Încearcă
ceva la mijloc și schimbă când Dusty pierde linia.

Dusty o să dea din bot ca un câine din coadă. Azi e în regulă.

---

## Misiune: Cu o mână pe perete

Dusty stă pe marginea din dreapta a liniei. Urmeaz-o până la capăt. Linia are cam **4 metri** și se
curbează ușor, o dată la dreapta și o dată la stânga. Ai **20 de secunde**.

**Rezultat așteptat**

Dusty merge legănându-se de-a lungul marginii și ajunge la capătul liniei.

```found-in
Când urmezi o margine, nu trebuie să știi mare lucru.
- factory: Cărucioarele din fabrici urmează o linie vopsită, dintr-o hală în alta.
- robot: Un robot aspirator merge la fel de-a lungul peretelui.
- tractor: Un tractor poate urma marginea dintre partea recoltată și cea nerecoltată a câmpului.
```
