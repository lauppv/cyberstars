```message
Ines: Eu îi spun mereu lui Dusty „puterea 200” și sper că iese bine. Dar cât de repede merge de fapt? Pe nisip, pe piatră, la deal?
```

Puterea și viteza nu sunt același lucru. Puterea e ce dai. Viteza e ce primești. O știi bine
de pe bicicletă: la deal apeși la fel de tare și abia te târăști.

Roțile îți pot spune adevărul. Pulsurile le numeri deja. Dacă te uiți și la ceas, știi câte
pulsuri au venit **într-un anumit timp**. Iar asta e viteza.

### Drum împărțit la timp

Să zicem că Dusty a numărat 12 pulsuri în ultima secundă. 12 \* 4,08 = 49 de centimetri. I-a
făcut într-o secundă, deci viteza lui e de 49 de centimetri pe secundă.

Faci așa, iar și iar:

1. ții minte câte pulsuri erau
2. aștepți o secundă
3. câte pulsuri **noi** au venit? Asta înseamnă numărul de acum minus numărul de atunci.

E aceeași scădere mică pe care o faci cu `millis()`. Acum minus atunci.

Iat-o folosită la altceva. Programul numără de câte ori rulează `loop()` și îți spune o dată
pe secundă câte ture au fost noi:

```cpp run
unsigned long ture = 0;
unsigned long tureAtunci = 0;
unsigned long ultima = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  ture++;
  if (millis() - ultima >= 1000) {
    ultima = ultima + 1000;
    Serial.println(ture - tureAtunci);
    tureAtunci = ture;
  }
}
```

### Un timp scurt sau unul lung?

Dacă măsori pe o zecime de secundă, primești un răspuns rapid și prost. La 70 de centimetri
pe secundă vin doar unul sau două pulsuri în timpul acesta. Unul în plus sau în minus și
viteza ta sare cu 40. Dacă măsori pe zece secunde, răspunsul e foarte bun, dar e o știre
veche. Pentru Dusty, o secundă e un compromis bun.

---

## Misiune: Vitezometrul

În programul acesta, Dusty merge cu puterea 100, iar după patru secunde cu puterea 200. O
dată pe secundă, trimite viteza din **ultima secundă**, în centimetri pe secundă. Doar
numărul, câte unul pe rând.

**Rezultat așteptat**

Întâi cam 35, apoi cam 70. Imediat după schimbare apare un număr între ele.

```found-in
Viteza e mereu un drum și un timp. Restul e aritmetică.
- car: Viteza unei mașini vine din pulsurile roților ei.
- wind: O rotiță cu cupe se învârte în vânt, iar pulsurile ei spun cât de tare bate.
- fan: Un calculator numără turele ventilatorului ca să vadă dacă mai merge.
```
