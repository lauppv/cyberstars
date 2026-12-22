```message
Omar: I-am cerut lui Dusty să se rotească până aude o stâncă, ca să o pot studia. Nu s-a rotit deloc! A scris că e o stâncă la 651 de centimetri. M-am uitat la poze o oră. Nu e nimic acolo, doar nisip până la cer!
```

Ce spune senzorul când nu are ce să audă? Strigi peste un câmp gol și nicio voce nu se
întoarce. Poți să tot aștepți. La un moment dat trebuie să spui: nu e nimic acolo.

### Răspunsul care înseamnă „niciun răspuns”

Senzorul lui Dusty aude o stâncă până la vreo **4 metri**. Dacă nu se întoarce niciun
ecou, așteaptă 38 de milisecunde și apoi renunță. Dar are un singur mod de a răspunde,
lungimea pulsului de pe `ECHO`. Așa că trimite un puls de 38 de milisecunde:

```signal
caption: Un ecou adevărat și pulsul lung care înseamnă „nu am auzit nimic”
step: O stâncă la 2 metri
ECHO: LOW 1ms, HIGH [11.6ms], LOW 30ms
step: Nimic până la 4 metri
ECHO: LOW 1ms, HIGH [38ms], LOW 3.6ms
```

Funcția ta `distanta()` își face calculul ca de obicei, 38000 / 58, și primești vreo 650.
Arată ca o distanță, dar nu e una. Este un cod pentru „nimic”.

Mulți senzori fac asta. Au un număr special care înseamnă altceva decât toate celelalte.
Scrie în documentația lor, iar cine nu o citește găsește stânci la 651 de centimetri.

### Spune ce vrei să spui

Deci verifică răspunsul special înainte să folosești numărul. Senzorul nu poate măsura mai
mult de 400 de centimetri, așa că tot ce e peste înseamnă „nimic”:

```cpp
if (cm > 400) {
  // nimic in fata
}
```

Ordinea întrebărilor contează. Întâi „am vreun răspuns?” și abia apoi „ce spune?”.

„Nimic în față” e o veste bună? Pentru Dusty da, drumul e liber. Dar ai grijă. Înseamnă
„nu am **auzit** nimic”. O stâncă cu o latură înclinată poate trimite sunetul în sus, spre
cer. Atunci senzorul nu aude nimic, iar stânca e tot acolo.

---

## Misiune: Stâncă sau nimic

Omar vrea o stâncă de studiat. Dusty se rotește pe loc până aude una. De două ori pe
secundă, privește în față și:

- când nu e nimic până la 4 metri, trimite `Liber` și rotește-te cu `mergi(60, -60)`
- când e ceva, oprește-te cu `mergi(0, 0)` și trimite `Stanca: 120 cm`, cu distanța
  măsurată

Trimite primul rând chiar de la început. `distanta()` și `mergi()` sunt deja în programul
tău.

**Rezultat așteptat**

Cât vede doar nisip gol, Dusty scrie `Liber` și se tot rotește. Imediat ce are o stâncă în
față, se oprește și scrie cât de departe e stânca.

```found-in
O valoare specială care înseamnă „nicio valoare” e ceva obișnuit și ușor de uitat.
- thermometer: O stație meteo cu un fir rupt poate raporta 85 sau -127 de grade.
- heart: Un ceas arată două linii în loc de un număr când nu îți simte pulsul.
- phone: O dată lipsă dintr-un telefon devine adesea 1 ianuarie 1970.
```
