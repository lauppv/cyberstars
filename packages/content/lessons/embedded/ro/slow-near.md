```message
Ines: Se oprește la timp și mă bucur. Dar se repede la stâncă precum o capră și apoi frânează brusc. Tubul de sticlă, mai știi?
```

Când mergi spre un perete pe întuneric, nu alergi ca să te oprești apoi brusc. Mergi din
ce în ce mai încet, cu mâna întinsă în față. Cu cât crezi că peretele e mai aproape, cu
atât faci pași mai mici.

Până acum Dusty alegea tranșant: merge sau se oprește, nimic între ele. Dar ai un număr
pentru distanță și ai 256 de viteze. De ce să nu le legi?

### O viteză care urmează distanța

Să zicem că fiecare centimetru de drum liber dă puțină putere. Departe sunt mulți
centimetri, așa că Dusty merge repede. Lângă stâncă sunt puțini, așa că merge încet. În
locul unde ar trebui să se oprească nu mai rămâne niciunul.

Ai nevoie de o singură linie de calcul. Iat-o cu alte numere și fără roți. Lumina clipește
mai repede când stânca e mai aproape:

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
  long pauza = constrain(distanta() * 3, 50, 1000);
  digitalWrite(LED, HIGH);
  delay(50);
  digitalWrite(LED, LOW);
  delay(pauza);
}
```

Așa face și senzorul care piuie când parchezi mașina.

### Numere care scapă de sub control

O astfel de linie are nevoie de garduri pe ambele părți și știi funcția pentru asta.
Gândește-te ce se întâmplă fără ele:

- Nimic în față înseamnă 650 de centimetri. Câtă putere ar da asta? Mult peste 255.
- Mai aproape decât locul de oprire, numărul scade sub zero. Cu funcția ta `mergi`, Dusty
  ar merge **înapoi**. Poate fi chiar util, dar azi nu vrem asta.

`constrain(x, jos, sus)` ține numărul acolo unde îi e locul.

Mai e ceva frumos la felul ăsta de a conduce. Nimeni nu mai trebuie să se gândească la
frânare. Dusty frânează singur, devreme când merge repede, ușor când merge încet. Mai
târziu în curs vei folosi aceeași idee ca să ții o direcție, și chiar are un nume.

---

## Misiune: Ca mâna pe întuneric

Lasă puterea să urmeze distanța până la stâncă:

- la 20 de centimetri sau mai aproape, puterea este 0
- fiecare centimetru în plus dă încă 3: la 30 de centimetri este 30
- puterea nu trece niciodată de 200

Verifică distanța până la stâncă de vreo douăzeci de ori pe secundă.

**Rezultat așteptat**

Dusty vine repede, merge din ce în ce mai încet și se oprește cam la 20 de centimetri
înaintea stâncii.

```found-in
Cu cât ținta e mai aproape, cu atât mișcarea e mai blândă. Multe mașini funcționează așa.
- construction: Liftul încetinește înainte de etajul tău, iar ultimii centimetri sunt foarte lenți.
- train: Metroul intră în stație cu o viteză din ce în ce mai mică.
- coffee: Un aparat bun toarnă încet ultimele picături, ca ceașca să nu fie niciodată prea plină.
```
