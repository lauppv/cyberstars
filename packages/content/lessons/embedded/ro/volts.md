```message
Ines: 614, 153, 0... Astea sunt liniuțe pe o riglă. Când testez senzorul pe biroul meu, văd volți. Poate Dusty să vorbească limba mea?
Omar: Și să și meargă în ea? Puterea maximă e 255, iar senzorul dă cel mult 5 volți. Deci fiecare volt valorează 255 / 5 = 51 de putere.
```

Poate, și e un singur calcul mic. Rigla are liniuța 0 la 0 volți și liniuța 1023 la 5
volți. Deci un pas pe riglă este 5 / 1023 volți, puțin sub 5 miimi de volt. Iei numărul de
pași, îl înmulțești cu mărimea unui pas și ai volții:

> volți = citire \* 5 / 1023

Pentru o citire de 512, asta înseamnă 512 \* 5 / 1023 = 2,5. Jumătate de riglă, jumătate
din 5 volți.

### Numere cu virgulă

2,5 nu încape într-un `int`. Ar deveni 2. Pentru numerele care au ceva după virgulă există
tipul `float`. În cod, virgula se scrie ca punct:

```cpp run temperatureSensor
#define CALDURA A1

void setup() {
  Serial.begin(9600);
}

void loop() {
  float volti = analogRead(CALDURA) * 5.0 / 1023;
  Serial.println(volti);
  Serial.println(volti, 3);
  delay(1000);
}
```

Aceeași tensiune e afișată de două ori. `println` arată două cifre după virgulă. Cu un al
doilea număr alegi câte vrei, aici trei.

Ai văzut că în cod scrie `5.0` și nu `5`? Acel mic `.0` îi spune cipului „te rog,
calculează și cu partea de după virgulă”. Pare un fleac și e foarte important. Peste două
lecții vei întâlni un program în care cineva l-a uitat.

### Când contează partea de după virgulă

Seara, senzorul dă 0,65 volți. Înmulțit cu 51, asta face 33 de putere: încet, dar Dusty
încă se mișcă. Pune 0,65 într-un `int` și devine 0. 0 ori 51 este 0, iar Dusty stă pe loc
cât încă mai e lumină. Un `int` știe doar 0, 1, 2, 3, 4 și 5 volți, așa că Dusty ar avea
doar șase viteze.

Și `mergi()` vrea numere întregi. Când îi dai 33,15, păstrează 33. E în regulă: nimeni nu
vede o parte dintr-un pas de putere. Ideea e să arunci restul **la final**, nu pe drum.

### Nu e gratis

Atunci de ce să nu folosești `float` peste tot? Cipul ăsta mic nu are nicio piesă care să
poată calcula cu virgulă. Trebuie să o facă în mulți pași mici, așa că un `float` durează
mai mult și ocupă mai mult din spațiul programului. La un senzor citit de două ori pe
secundă nu observă nimeni. Dar contoarele și pinii rămân numere întregi.

Nici `float` nu e perfect. Păstrează vreo șase sau șapte cifre, iar restul e rotunjit.
Pentru un senzor e mai mult decât suficient.

---

## Misiune: Limba lui Ines

Programul tău are deja gata funcția `mergi()` din Partea 3. De două ori pe secundă:

- citește senzorul de lumină și trimite tensiunea lui, cu două cifre după virgulă. Doar
  numărul, câte unul pe rând.
- mergi înainte cu tensiunea înmulțită cu 51, la fel pe ambele părți.

**Rezultat așteptat**

Într-o zi senină, cu lumina la 60%, citești `3.00` sau foarte aproape, iar Dusty merge
cu 153. Seara citește `0.65` și încă înaintează încet.

```found-in
În spatele fiecărui număr de pe un ecran e un pas mic de la volți la ceva util.
- phone: Telefonul măsoară tensiunea bateriei și ți-o arată în procente.
- factory: Cine repară utilaje caută piesa stricată cu un voltmetru.
- keyboard: Un pian electric măsoară dintr-o tensiune cât de tare apeși.
```
