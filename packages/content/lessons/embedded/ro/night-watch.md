```message
Ines: Dusty trebuie să mai petreacă o noapte afară. Stația se deschide dimineață. Parchează-l la stânca cea mare, ferit de vânt. Trec eu din când în când și îl întreb ce mai face.
Omar: Și dacă se face prea frig?
Ines: Atunci își aprinde lampa, iar eu alerg.
```

În noaptea asta Dusty are două motive să se trezească. Unul vine în fiecare secundă, celălalt vine
când vrea el. Dusty trebuie să știe care a fost și să facă ce trebuie.

Bateria e mică și n-o încarcă nimeni. Drumul până la stâncă îi ia cea mai mare parte.

---

## Misiune: Două sonerii

Mai întâi Dusty parchează: cu `mergi(70, 70)` până la stânca cea mare, până o atinge bara de
protecție. Apoi doarme în somn adânc toată noaptea.

**În fiecare secundă** se uită la temperatură:

- Sub **-30 de grade**, lampa de pe pinul 13 se aprinde.
- Se stinge la loc peste **-25 de grade**.

**Când cineva apasă butonul**, răspunde cu numărul vizitei și cu temperatura în grade întregi. O
apăsare, un răspuns:

```text
Vizita 1: -20
```

După **20 de secunde**, trebuie să rămână cel puțin **10 procente** din baterie.

`mergi()` și `dormiOSecunda` sunt în programul tău. `dormiOSecunda` se întoarce mai devreme dacă altă
întrerupere trezește cipul.

**Rezultat așteptat**

Dusty parchează la stâncă, iar noaptea e liniștită. Fiecare vizită își primește răspunsul, iar lampa
luminează când devine periculos.

```found-in
Dormi, dar cu urechile deschise: multe mașini păzesc ceva în felul ăsta.
- fridge: Un frigider pentru medicamente cere ajutor dacă se face prea cald înăuntru.
- cctv: O cameră din pădure doarme până trece un animal pe lângă ea.
- lock: Alarma unei case doarme și ascultă toate ferestrele în același timp.
```
