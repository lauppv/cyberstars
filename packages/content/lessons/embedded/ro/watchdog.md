```message
Omar: Dusty mă întreabă în fiecare secundă dacă drumul din față e tot liber și merge mai departe cât așteaptă să-i spun da. Ieri m-am dus să-mi iau un sandviș. Dusty aștepta un da, și mergea, și aștepta, și mergea, direct într-o stâncă.
```

Uită-te la bucla asta mică. Ai scris multe la fel:

```cpp
while (Serial.available() == 0) {
}
```

„Așteaptă până vine un răspuns.” Și dacă nu vine niciunul? Atunci așteaptă. Pentru totdeauna.
Programul nu e stricat, dar nu va merge niciodată mai departe.

De cele mai multe ori poți preveni asta cu un timeout, și așa ar trebui. Dar nimeni nu găsește toate
locurile. Se strică o piesă care a mers mereu. Se slăbește un fir. Și undeva e o buclă de care ai
uitat.

### Câinele

Acum vei vedea de ce al doilea ceas din cip se numește **watchdog**. Imaginează-ți un câine care
trebuie mângâiat la fiecare două secunde. Cât timp îl mângâie cineva, tace. Dacă nu-l mângâie nimeni,
înseamnă că stăpânul lui a pățit ceva. Latră atât de tare încât se trezește toată lumea.

Mângâiatul înseamnă: „Sunt tot aici.” Lătratul înseamnă: cipul primește un **reset**. Pornește din
nou de la început, cu `setup`, ca și cum i-ai fi luat alimentarea și i-ai fi dat-o înapoi.

```cpp
#include <avr/wdt.h>

wdt_enable(WDTO_2S);    // vine cainele: doua secunde
wdt_reset();            // mangaie cainele
```

Rulează programul ăsta și uită-te cum latră câinele, iar și iar:

```cpp run
#include <avr/wdt.h>

void setup() {
  Serial.begin(9600);
  Serial.println("Buna dimineata");
  wdt_enable(WDTO_2S);
}

void loop() {
  Serial.println("lucrez");
  delay(300);

  if (millis() > 1500) {
    Serial.println("blocat");
    while (true) {
    }
  }

  wdt_reset();
}
```

### Unde îl mângâi?

Într-un singur loc, pe unde programul tău trece când totul e bine. Finalul lui `loop` e potrivit. Nu
pune niciodată mângâiatul în bucla care s-ar putea bloca. Acolo spune „Sunt tot aici”, deși nu e
nimeni acasă.

Și toată munca normală trebuie să încapă între două mângâieri. Dacă `loop` are uneori nevoie de trei
secunde, un câine de două secunde latră degeaba.

După un reset, totul e uitat. Toate variabilele încep din nou. Nu e plăcut. Dar un rover care uită
ceva e mai bun decât unul blocat pentru totdeauna.

De asta `setup`-ul lui Dusty oprește mai întâi roțile. Orice s-ar fi întâmplat înainte de reset,
pornește din nou stând pe loc.

---

## Misiune: Câinele de serviciu

Iată programul. Dusty întreabă baza `Liber?`, așteaptă un răspuns, apoi merge o secundă cu
`mergi(150, 150)`. Cât așteaptă răspunsul următor, roțile se învârt mai departe. Dacă baza nu
răspunde, Dusty e blocat în bucla de așteptare și tot merge, și tot merge.

Adaugă un watchdog de **2 secunde**. Programul în sine rămâne cum e.

**Rezultat așteptat**

Când baza tace prea mult, Dusty repornește: roțile se opresc înainte de stâncă, și Dusty întreabă
încă o dată. Cât timp baza răspunde, câinele tace, iar Dusty merge mai departe.

```found-in
Aproape orice mașină la care nu poate ajunge nimeni are un watchdog.
- router: Multe routere repornesc singure când se blochează.
- train: Un mecanic de tren trebuie să apese o pedală iar și iar, altfel trenul frânează.
- satellite: Un satelit care nu mai aude nimic de la programul lui îl oprește și îl pornește din nou.
```
