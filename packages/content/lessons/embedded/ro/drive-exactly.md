```message
Omar: E o piatră la exact doi metri în față și tare mi-ar plăcea s-o am sub cameră. Săptămâna trecută, secundele tale au fost bune. Azi, același program se oprește prea devreme.
Ines: Bateria îmbătrânește. Motoarele nu se mai învârt la fel de repede ca înainte.
```

O baterie veche, un motor rece, puțin praf în angrenaje: multe lucruri îl fac pe Dusty mai
lent, iar atunci doi metri durează mai mult. Cu ceasul n-ai cum să câștigi. Dar roților nu
le pasă cât durează. Doi metri înseamnă 49 de pulsuri, azi, mâine și la anul.

Așa că oprește-te după roți, nu după ceas. „Mergi 2,2 secunde” devine „mergi până am numărat
49”.

### Mai merge puțin din inerție

Încearcă la viteză mare și vei vedea că Dusty merge puțin prea departe. Știi de ce: când
oprești curentul, roverul mai merge puțin din inerție. La putere maximă, asta înseamnă cam
16 centimetri, patru pulsuri pe care nu le-ai vrut.

Ce poți face? Sunt două idei bune:

- **Oprește-te mai devreme.** Dacă știi că mai merge 10 centimetri din inerție, oprește-te cu
  10 centimetri înainte de final. Merge doar dacă viteza e mereu aceeași.
- **Încetinește înainte de final.** Mergi repede cea mai mare parte a drumului, apoi încet
  la ultimele câteva pulsuri. Un rover lent se oprește aproape pe loc. Merge pe orice
  teren și e felul în care ai parca o mașină.

```signal
caption: Puterea pe un pin de viteză: întâi repede, apoi încet pe ultima bucată
VITEZA: (HIGH 700us, LOW 324us) x3, (HIGH 300us, LOW 724us) x3, LOW 2ms
```

### Pornește de la zero

Dacă vrei să mergi de mai multe ori, contoarele trebuie să revină la 0 înainte de fiecare
drum. Cel mai bine pui și asta în funcție: pune pe zero, pornește, așteaptă pulsurile,
oprește. Din afară e un singur rând, iar pulsurile vechi nu te mai pot încurca.

```cpp run motors wheelCounters
volatile int pulsuri = 0;

void numara() {
  pulsuri++;
}

void rotesteRoata(int cate) {
  pulsuri = 0;
  analogWrite(5, 90);
  while (pulsuri < cate) {
  }
  analogWrite(5, 0);
  delay(800);
}

void setup() {
  attachInterrupt(digitalPinToInterrupt(2), numara, RISING);
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  digitalWrite(4, HIGH);
  rotesteRoata(10);
  rotesteRoata(5);
  rotesteRoata(5);
}

void loop() {
}
```

Încă un gând: ce se întâmplă dacă o roată e blocată? Atunci pulsurile nu mai vin și
`while`-ul acesta așteaptă la nesfârșit. Știi leacul: o limită. Azi ai voie s-o lași
deoparte.

---

## Misiune: Sub cameră

Mergi **doi metri** drept înainte și oprește-te la cel mult **8 centimetri** de locul
potrivit. Numără pulsurile. Ceasul nu te ajută aici.

**Rezultat așteptat**

Dusty merge, încetinește și se oprește la doi metri în față.

```found-in
Încetinește înainte de final și ajungi unde vrei.
- construction: Un lift încetinește, ca podeaua lui și podeaua ta să fie la aceeași înălțime.
- train: Un tren se oprește cu ușile exact la semnele de pe peron.
- printer: Capul unei imprimante încetinește înainte de marginea hârtiei.
```
