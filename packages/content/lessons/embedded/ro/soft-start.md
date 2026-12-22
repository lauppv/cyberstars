```message
Ines: Săptămâna viitoare transportăm un tub de sticlă cu praf marțian. De fiecare dată când pornește, Dusty smucește. Tubul nu rezistă la așa ceva.
```

Gândește-te la un șofer de autobuz. Unul slab apasă pedala până la podea și toată lumea
cade pe spate. Unul bun o apasă încet și nici nu te oprești din citit. Dusty ar trebui să
fie șoferul cel bun.

### O viteză care crește

Până acum ai scris un singur număr pe pinii de viteză, iar motoarele au sărit direct la
el. Dar poți să scrii și multe numere, unul după altul, fiecare puțin mai mare decât
precedentul. Atunci viteza urcă precum treptele unei scări. Dacă treptele sunt destul de
mici, nu le simte nimeni. Asta se numește **rampă**.

O buclă `for` e exact ce trebuie. Aici face LED-ul să clipească din ce în ce mai repede:

```cpp run led
#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
  for (int pauza = 500; pauza >= 50; pauza = pauza - 50) {
    digitalWrite(LED, HIGH);
    delay(pauza);
    digitalWrite(LED, LOW);
    delay(pauza);
  }
}

void loop() {
}
```

La motoare, variabila buclei este puterea. La fiecare tură o scrii pe ambele părți și
aștepți puțin înainte de treapta următoare.

### Cât ține fiecare treaptă?

Să zicem că vrei să ajungi de la 0 la 200 într-o secundă, în trepte de câte 10. Asta
înseamnă 20 de trepte. O secundă are 1000 de milisecunde, iar 1000 / 20 = 50. Deci fiecare
treaptă așteaptă 50 de milisecunde.

Încearcă să privești cele două numere separat. Mărimea treptei spune cât de lină este
rampa. Pauza spune cât durează. Treptele mari cu pauze lungi se simt ca o scară. Treptele
mici cu pauze scurte se simt ca o pantă.

Și la final? O oprire bruscă e la fel de rea ca o pornire bruscă. Coborârea este aceeași
buclă, parcursă invers. Ai grijă ca ultimul număr pe care îl scrie să fie chiar 0. Dacă
bucla se termină la 5, Dusty se tot mișcă foarte încet, toată noaptea.

---

## Misiune: Nu sparge sticla

Mergi drept înainte, ca un șofer bun de autobuz:

1. puterea crește uniform de la 0 la 255 în **două secunde**
2. viteză maximă timp de **o secundă**
3. puterea scade uniform până la 0 în **două secunde**
4. Dusty stă pe loc

Folosește trepte de 5 sau mai mici.

**Rezultat așteptat**

Dusty pornește lin, merge și se oprește lin. Tot drumul durează cinci secunde.

```found-in
Pornirile line protejează oamenii, motoarele și tot ce este transportat.
- train: Metroul prinde viteză încet, ca oamenii care stau în picioare să nu cadă.
- construction: Liftul dintr-o clădire înaltă pornește și se oprește atât de lin, încât abia îl simți.
- drill: O bormașină bună pornește încet când apeși puțin.
```
