```message
Omar: Data trecută am măsurat drumul până la stâncă cu rigla, pe o poză. Dacă greșesc cu jumătate de metru, Dusty rămâne cu botul turtit. Acum poate să aibă grijă singur?
```

Poate. Dusty are roți și are urechi. Astăzi le unești, iar acest pas mic face dintr-o
mașinuță de jucărie un rover. O mașinuță face ce i s-a spus. Un rover se uită la lume și
abia apoi hotărăște.

### Privește, hotărăște, acționează și ia-o de la capăt

Aproape fiecare robot din lume rulează aceeași buclă:

1. **privește**: întreabă senzorii
2. **hotărăște**: e prea aproape?
3. **acționează**: mergi mai departe sau oprește-te
4. ia-o de la capăt

Fiecare tură este doar o bucățică din drum. Dusty nu știe cât va merge. La fiecare tură se
întreabă doar: pot să mai merg încă o clipă?

Iată aceeași buclă pe ceva care stă pe loc. Lumina se aprinde când ceva e mai aproape de
un metru:

```cpp run distanceSensor led rock=1.6
#define TRIG 9
#define ECHO 10
#define LED 13

long distanta() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(LED, OUTPUT);
}

void loop() {
  if (distanta() < 100) {
    digitalWrite(LED, HIGH);
  } else {
    digitalWrite(LED, LOW);
  }
  delay(50);
}
```

Compară cu bara de protecție. Și acolo întrebai lumea la fiecare tură, dar aflai de stâncă
abia când o atingeai deja. Acum știi destul de devreme ca să faci ceva.

### Dusty are nevoie de loc ca să se oprească

Când pui viteza pe 0, roțile nu se opresc imediat. La o viteză medie, Dusty mai merge din
inerție vreo zece centimetri. Deci nu ajunge exact în locul unde i-ai spus să se oprească.
Dacă vrei să fii în siguranță, oprește-te puțin mai devreme. Așa face și un șofer: cu cât mergi mai
repede, cu atât frânezi mai devreme.

O pauză mică, de 50 de milisecunde, între două priviri îi dă timp ultimului sunet să se
stingă.

---

## Misiune: Ochi buni, frâne bune

Mergi înainte cu o putere de 150. Când stânca e mai aproape de **30 de centimetri**,
oprește-te. Apoi rămâi acolo.

Funcția `mergi` din partea trecută e deja în programul tău. În fiecare test, stânca e la
altă distanță.

**Rezultat așteptat**

Dusty merge până la stâncă, se oprește în fața ei fără să o atingă și stă pe loc.

```found-in
Privește, hotărăște, acționează, din nou: bucla asta conduce aproape tot ce se mișcă singur.
- car: O mașină care frânează singură măsoară de multe ori pe secundă distanța până la cea din față.
- robot: Un aspirator robot încetinește în fața canapelei și se întoarce.
- drone: O dronă se oprește în aer când un copac e prea aproape.
```
