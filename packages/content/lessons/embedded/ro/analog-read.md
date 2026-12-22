```message
Omar: E zi sau noapte unde stă Dusty? Te rog, nu-mi spune da sau nu. Vreau să știu câtă lumină e.
Ines: Și Dusty ar trebui să știe. Roțile lui beau din panourile solare. În plin soare poate să gonească, seara trebuie să meargă încet, iar noaptea trebuie să stea pe loc.
```

Butonul știe două cuvinte, apăsat și neapăsat. Dar lumea nu e așa. Nu e doar lumină sau
întuneric. Există amiaza, seara și o cameră cu o singură lampă mică.

Dusty are pe spate un senzor de lumină. E legat la un alt fel de pin:

```wiring
A0 <- OUT
```

### Un pin care dă un număr

Senzorul de lumină schimbă tensiunea de pe firul lui. În plin soare, tensiunea e de 5
volți. În întuneric complet e 0. Între ele poate fi oricât: 1,3 volți, 2,75 volți.

Un semnal care poate avea orice valoare, ca acesta, se numește **analogic**. Cei șase pini
de la A0 la A5 îl pot măsura. `digitalRead` ți-ar spune doar „mai mult de jumătate” sau
„mai puțin de jumătate”. Pentru răspunsul adevărat există `analogRead`:

```cpp
int citire = analogRead(A0);
```

Îți dă un număr de la **0 la 1023**. 0 înseamnă 0 volți, 1023 înseamnă 5 volți, iar 512 e
cam jumătate.

De ce 1023? Cipul măsoară cu zece biți, iar zece biți pot forma 1024 de numere diferite.
Dacă numeri de la 0, ultimul este 1023. Imaginează-ți o riglă cu 1024 de liniuțe între 0
și 5 volți. Cipul îți spune la ce liniuță ajunge tensiunea.

Mai e la bord un senzor de același fel, pentru temperatură, pe A1. Iată ce spune pinul
lui:

```cpp run temperatureSensor
#define CALDURA A1

void setup() {
  Serial.begin(9600);
}

void loop() {
  int citire = analogRead(CALDURA);
  Serial.println(citire);
  delay(1000);
}
```

În jur de 61. Sunt 61 de grade pe Marte? Nu. E doar un loc de pe riglă. Ce înseamnă vei
afla peste două lecții. Vezi că numărul se schimbă uneori cu unu? Tensiunea nu stă
niciodată perfect pe loc. E ceva normal la orice senzor analogic.

Nu ai nevoie de `pinMode` pentru `analogRead`. Pinii analogici ascultă singuri.

### analogRead și analogWrite

Numele sunt ca doi frați, dar vorbesc limbi diferite. `analogRead` dă numere de la 0 la
1023, iar `analogWrite` primește de la 0 la 255. Dacă vrei să trimiți o citire la un motor
sau la o lampă, împarte-o întâi la 4: 1023 / 4 este 255, iar 512 / 4 este 128, jumătate
din putere pentru jumătate din lumină.

Funcția ta `mergi()` își dă numerele mai departe lui `analogWrite`, deci vorbește și ea
limba cu numere mici. Soarele puternic dă o citire mare, iar o citire mare împărțită la 4
înseamnă multă putere. Întunericul dă 0, iar puterea 0 înseamnă că roțile stau pe loc.

---

## Misiune: Atât de repede cât permite soarele

Programul tău are deja gata funcția `mergi()` din Partea 3. De **două ori pe secundă**:

- citește senzorul de lumină și trimite numărul la bază, câte unul pe rând, la 9600 baud
- mergi înainte cu acea citire împărțită la 4, la fel pe ambele părți

Când apeși Rulează pe pagină, o zi întreagă trece în jumătate de minut: amiază, seară, noapte
și din nou dimineață. Urmărește numărul, cerul și roțile.

**Rezultat așteptat**

Un număr nou la fiecare jumătate de secundă. La amiază Dusty gonește. Seara numărul scade
și Dusty încetinește. Noaptea stă pe loc, iar dimineața pornește din nou.

```found-in
Tot ce e „mai mult sau mai puțin”, și nu „da sau nu”, începe cu un semnal analogic.
- gamepad: Maneta mică a unui gamepad știe cât de tare o împingi, nu doar încotro.
- speaker: Un microfon îți transformă vocea într-o tensiune care urcă și coboară.
- scale: Un cântar de bucătărie măsoară o tensiune mică, ce crește odată cu greutatea.
```
