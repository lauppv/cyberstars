```message
Ines: Acum cincizeci și două de lecții ai făcut lumina asta să clipească. Azi o faci din nou și va arăta la fel. Dar pe dinăuntru totul e diferit.
Omar: Iar azi Dusty înaintează spre o stâncă în timp ce clipește. Trebuie să se oprească în clipa în care o atinge cu bara de protecție.
```

În programul vechi, cipul aprindea lumina, dormea o jumătate de secundă, o stingea, dormea
din nou. Își petrecea aproape toată viața dormind. Iar un cip care doarme nu își simte
bara de protecție. Dacă stânca apare cât doarme, Dusty împinge în ea mai departe, cu
roțile săpând în nisip, până se trezește cipul. Azi va clipi în același ritm, iar între
două clipiri va fi liber.

### Uită-te la ceas

Imaginează-ți că fierbi un ou. Stai cinci minute în fața lui și nu faci nimic? Te uiți la
ceas și ții minte când l-ai pus. Apoi pui masa. Din când în când ridici privirea: au trecut
cinci minute? Nu? Atunci vezi mai departe de masă.

În cod e nevoie de trei lucruri:

1. o variabilă care ține minte **când ai făcut-o ultima dată**
2. o întrebare la fiecare tură: **a trecut destul timp de atunci?**
3. dacă da, faci treaba și ții minte noul timp

```cpp run
unsigned long ultima = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  unsigned long acum = millis();
  if (acum - ultima >= 1500) {
    ultima = acum;
    Serial.println("Oul inca fierbe");
  }
}
```

În programul acesta nu există niciun `delay`. `loop()` se tot rotește, de mii de ori pe
secundă. Aproape de fiecare dată răspunsul e „încă nu”, iar tura se termină imediat.

`ultima` trebuie să stea în afara lui `loop()`. O variabilă dinăuntru e nouă la fiecare
tură și ar uita.

### Aprins, stins, aprins, stins

Pentru un mesaj e de ajuns să faci același lucru de fiecare dată. O lumină trebuie să se
schimbe: dacă era aprinsă, acum trebuie să se stingă. Deci mai ai nevoie de o variabilă
care ține minte cum e lumina. Iar `!` o întoarce: `!true` este `false`. Știi asta de la
întrerupător.

### Bara de protecție, la fiecare tură

Bara de protecție a lui Dusty e pe pinul 8, ca în a doua parte a cursului. Are nevoie de
un pull-up, iar `LOW` înseamnă „ating o stâncă”. Acum că `loop()` nu mai doarme niciodată,
o poți verifica la fiecare tură: atinge, oprești roțile. Nu atinge, înaintezi cu
`mergi(70, 70)`, destul de încet ca să atingă o stâncă ușor.

### Cât de liber e?

Hai să măsurăm. Adună unu la un contor la fiecare tură. Când se aprinde lumina, uită-te la
contor și pune-l înapoi pe 0. În programul vechi, cu două `delay`-uri, era exact o tură la
fiecare clipire. Ce crezi, câte sunt acum?

---

## Misiune: Lumina liberă

Programul tău are deja gata funcția `mergi()` din Partea 3.

- Fă LED-ul să clipească: o jumătate de secundă aprins, o jumătate de secundă stins, fără
  `delay`.
- De fiecare dată când LED-ul **se aprinde**, trimite câte ture a făcut `loop()` de când
  s-a aprins ultima oară. Doar numărul, singur pe rândul lui. Folosește un tip cu mult loc.
- Înaintează cu `mergi(70, 70)` și oprește roțile imediat ce bara de protecție atinge o
  stâncă.

**Rezultat așteptat**

Lumina clipește ca în a doua lecție. Dusty înaintează până la stâncă și se oprește în
clipa în care o atinge, iar lumina clipește mai departe. Iar numerele sunt uriașe.

```found-in
Între două bătăi, un cip poate munci cât pentru o zi întreagă.
- washing-machine: Cât se învârte tamburul, cipul numără și timpul și supraveghează ușa.
- microwave: Încălzește, arată secundele și ascultă butoanele, toate deodată.
- watch: Un ceas doarme între două secunde ca să își economisească bateria și se trezește la fiecare tic.
```
