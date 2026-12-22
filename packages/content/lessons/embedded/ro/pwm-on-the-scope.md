```message
Ines: Ai întrebat cum poate un pin să dea jumătate din puterea lui. Te las să vezi cu ochii tăi. Ți-am pus pe pagină unealta mea preferată: un osciloscop.
```

Sub placă ai azi o fereastră nouă, **osciloscopul**. El desenează ce se întâmplă pe un pin în timp.
Inginerii îl folosesc în fiecare zi, pentru că arată lucruri mult prea rapide pentru ochi.

### Pornit și oprit, foarte repede

Iată secretul: pinul nu dă niciodată jumătate. Dă tot, apoi nimic, apoi iar tot, cam de o mie de ori
pe secundă. La jumătate de putere e HIGH jumătate din timp:

```signal
caption: Același pin cu trei numere diferite în analogWrite
step: analogWrite(pin, 64). E HIGH un sfert din timp
VITEZA: (HIGH 250us, LOW 750us) x4
step: analogWrite(pin, 128). E HIGH jumătate din timp
VITEZA: (HIGH 500us, LOW 500us) x4
step: analogWrite(pin, 191). E HIGH trei sferturi din timp
VITEZA: (HIGH 750us, LOW 250us) x4
```

Gândește-te la un copil în leagăn. Îl împingi puțin de fiecare dată când vine înapoi, iar leagănul se
mișcă lin, deși împingerile tale sunt scurte. Și un motor e greu. Nu poate să pornească și să se oprească de o mie de ori pe
secundă, așa că simte doar **media** tuturor acestor împingeri.

Felul acesta de a face „jumătate” din pornit și oprit se numește **PWM**. Literele vin de la pulse
width modulation, adică modularea lățimii pulsului: schimbi cât de lat e fiecare puls. Partea din
timp în care pinul e HIGH se numește **factor de umplere** (în engleză, duty). Deci
`analogWrite(pin, 128)` dă un factor de umplere de 50%.

Un LED îi face ochiului tău același truc. E aprins complet, apoi stins complet, iar tu vezi o lumină
de două ori mai slabă.

### Cum citești osciloscopul

Apasă Rulează și uită-te la cele două linii, câte una pentru fiecare parte. Osciloscopul așteaptă până
când un pin trece pe HIGH și începe desenul acolo, așa că imaginea stă pe loc. Sub ea citești factorul
de umplere în procente. Cu butoanele poți arăta mai mult sau mai puțin timp.

Încearcă alte numere în programul tău și privește cum se lățesc pulsurile. Distanța de la o urcare la
următoarea rămâne aceeași, oricare ar fi numărul. Se schimbă doar lățimea.

---

## Misiune: Două pulsuri diferite

Fă osciloscopul să arate doi factori de umplere diferiți în același timp, cu ambele părți mergând
înainte:

- **75%** pe partea stângă, pinul 5
- **25%** pe partea dreaptă, pinul 6

Lasă-le așa. Ce crezi că o să facă Dusty?

**Rezultat așteptat**

Sub osciloscop citești 75% și 25%. Iar pe teren, Dusty merge în cerc spre dreapta.

```found-in
Prin PWM, cipurile mici hotărăsc „cât de mult” cu un pin care știe doar da și nu.
- lightbulb: Becurile LED care își pot schimba luminozitatea se aprind și se sting foarte repede.
- drone: Motoarele unei drone mici își primesc puterea din pulsuri ca acestea.
- heater: O plită electrică își pornește și își oprește căldura ca să țină tigaia la „mediu”.
```
