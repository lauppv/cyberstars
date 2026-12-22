```message
Ines: Dusty a scăpat de stâncă, bravo. Dar parașuta a aterizat chiar lângă ea și are și ea o lumină care clipește. De departe nu îmi dau seama care e Dusty.
Omar: Iar eu tot vreau o poză cu stânca aceea. Poate Dusty să se strecoare înapoi până la ea? Foarte încet de data asta, ca să nu se mai lovească de ea.
```

Două lumini care clipesc la fel arată la fel. Dusty are nevoie de o lumină pe care nimeni să
nu o confunde cu alta. Ceva ca bătăile inimii: două bătăi scurte, apoi o pauză.

Și mersul pe furiș? Roțile lui Dusty știu doar pornit și oprit, viteză maximă sau nimic. Dar
un impuls scurt, o pauză, încă un impuls scurt... și roverul se mișcă doar puțin de fiecare
dată. Așa că și roțile primesc bătăi de inimă, iar o lumină care bate și se mișcă nu poate fi
a parașutei.

### Un ritm e o listă de așteptări

O clipire are doi pași: aprins, stins. Dar nimic nu te obligă să te oprești la doi. `loop()`
poate avea oricâți pași vrei, iar fiecare pas poate dura cât vrei tu. Deci poți face orice
ritm: doar îl scrii, pas cu pas.

Hai să facem unul. O clipire lungă, una scurtă, apoi o pauză:

```signal
caption: Una lungă, una scurtă, apoi o pauză. Tot ritmul durează două secunde
LED: (HIGH [600ms], LOW [200ms], HIGH [200ms], LOW [1s]) x2
```

Ajută să îl desenezi așa înainte să scrii cod, chiar și pe hârtie. Fiecare bucată din desen
devine două linii: una care schimbă lumina și una care așteaptă.

```cpp run led
#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);   // clipirea lunga
  delay(600);
  digitalWrite(LED, LOW);
  delay(200);

  digitalWrite(LED, HIGH);   // clipirea scurta
  delay(200);
  digitalWrite(LED, LOW);    // pauza
  delay(1000);
}
```

Adună așteptările: 600 + 200 + 200 + 1000 = 2000. Toate delay-urile din `loop()` dau împreună
durata unui ritm întreg. Asta te ajută și invers. Dacă știi cât trebuie să dureze ritmul, poți
afla cât de lungă trebuie să fie pauza.

### Scurt pentru un cip nu e scurt pentru tine

Cât de scurtă poate fi o clipire? Pentru cip, o miime de secundă e mult timp: face mii de pași
mici în ea. Pentru ochiul tău nu e aproape nimic. O clipire de 100 de milisecunde e scurtă,
dar o vede toată lumea. Dacă scazi mult sub 30, oamenii încep să o rateze. Încearcă în exemplul
de mai sus: schimbă 200 de la clipirea scurtă în 20, apoi în 5.

### Roțile se învârt și cât timp cipul așteaptă

În lecția trecută, lumina rămânea cum era cât timp cipul aștepta în `delay()`. La roți e la
fel. `inainte()` le pornește, iar ele se învârt mai departe, prin fiecare `delay()`, până când
programul apelează `opreste()`. Deci un impuls de 100 de milisecunde are trei linii:

```cpp
inainte();
delay(100);
opreste();
```

Un impuls atât de scurt nici nu îl aduce pe Dusty la viteza maximă. Mai merge câțiva
centimetri din inerție și se oprește. În Partea 3 o să înveți un mod mult mai rapid de a porni și opri
motoarele, și așa obții orice viteză între nimic și maxim.

---

## Misiune: Două bătăi și o pauză

Stânca e la puțin peste doi metri în față. Dă-i lui Dusty o bătaie de inimă care durează exact
**o secundă**:

1. o clipire de 100 de milisecunde
2. 100 de milisecunde de întuneric
3. încă o clipire de 100 de milisecunde
4. întuneric până se termină secunda

Apoi începe următoarea bătaie de inimă, și tot așa, la nesfârșit. Cât durează ultima
așteptare?

Roțile bat odată cu lumina: împing înainte cât timp lumina e aprinsă și stau pe loc cât timp e
întuneric. Funcțiile pentru roți din primele lecții sunt la sfârșitul programului tău.

**Rezultat așteptat**

Două clipiri scurte la începutul fiecărei secunde, fiecare cu un mic impuls. În zece secunde,
Dusty se strecoară până aproape de stâncă și nu o atinge. Un Dusty care merge tot timpul e la
stâncă în două secunde.

```found-in
Aparatele folosesc ritmuri de lumină când o singură lumină trebuie să spună multe lucruri.
- router: Un router de internet clipește într-un fel pentru „mă conectez” și în alt fel pentru „nu am internet”.
- ship: Fiecare far de pe coastă are ritmul lui, așa că un căpitan de vapor știe care e.
- bell: Un detector de fum clipește rar când totul e bine și des când simte fum.
```
