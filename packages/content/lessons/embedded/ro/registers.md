```message
Ines: Am o piesă nouă care măsoară solul cu o sclipire de lumină. Sclipirea trebuie să fie mai scurtă de o milionime de secundă. Am încercat cu digitalWrite și piesa doar a râs de mine.
Omar: Atunci las-o să măsoare drumul până la stânca cea mare. Dusty se apropie încet, iar bara de protecție îl oprește acolo, ca de obicei.
```

`digitalWrite` e comod, dar e lent. Durează cam patru milionimi de secundă. Pentru un om nu
înseamnă nimic. Dar cipul ar putea s-o facă de treizeci de ori mai repede. Ce face
`digitalWrite` în tot timpul acesta? Caută unde e pinul, verifică dacă e folosit pentru
`analogWrite` și altele. E politicos.

Azi deschizi capota și învârți chiar tu șurubul.

### Pinii locuiesc în bytes

În interiorul cipului, pinii sunt împărțiți în grupuri de câte opt, numite **porturi**.
Pinii de la 8 la 13 țin de portul B. Și fiecare port are câțiva bytes speciali,
**registrele**. Nu sunt memorie obișnuită. Biții lor sunt legați de pini. Schimbi bitul și
se schimbă pinul.

```text
bitul portului B:   5       4       3       2       1       0
pinul:             13      12      11      10       9       8
pe Dusty:         LED   buton       -    ecou    trig    bara
```

Portul B are trei registre:

- `DDRB` spune dacă un pin e ieșire. 1 e ieșire, 0 e intrare. Asta face `pinMode`.
- `PORTB` spune dacă o ieșire e pe HIGH sau pe LOW. Asta e `digitalWrite`.
- `PINB` îți spune ce e acum pe pini. Asta e `digitalRead`.

Deci toate funcțiile pe care le-ai folosit de la prima lecție au fost doar feluri
politicoase de a schimba acești biți.

### Știi deja cum

Ai învățat să atingi un singur bit și să-i lași în pace pe ceilalți când ai împachetat opt
răspunsuri într-un byte. Aici e exact la fel. Iată LED-ul, pus să clipească fără niciuna
dintre funcțiile vechi:

```cpp run led
#define BIT_LED 5

void setup() {
  DDRB |= (1 << BIT_LED);
}

void loop() {
  PORTB |= (1 << BIT_LED);
  delay(200);
  PORTB &= ~(1 << BIT_LED);
  delay(200);
}
```

`x |= y` e scris pe scurt pentru `x = x | y`, iar `&=` la fel.

Ai grijă să lași ceilalți biți în pace. `PORTB = (1 << 5)` ar aprinde și el LED-ul. Dar ar
stinge în aceeași clipă tot restul de pe portul acesta: senzorul de distanță, pull-up-ul
butonului, tot.

Și bara de protecție stă pe portul acesta, pe bitul 0. Pull-up-ul ei e un bit din `PORTB`:
la o intrare, un 1 acolo pornește pull-up-ul. Asta e tot ce face `INPUT_PULLUP`. Scrii
byte-ul întreg și pull-up-ul a dispărut. Pinul barei rămâne în aer, citește zgomot, iar
Dusty simte stânci care nu există.

### Întreabă un pin

`PINB` îi ține pe toți cei șase pini deodată. Întrebi despre unul dintre ei așa cum ai
întrebat despre un singur răspuns din byte:

```cpp
if ((PINB & (1 << 0)) == 0) {
  // pinul 8 e pe LOW: bara atinge o stanca
}
```

`PINB & (1 << 0)` păstrează bitul 0 și aruncă restul. E 0 cât timp pinul e pe LOW.

### Ar trebui să scrii mereu așa?

Nu. `digitalWrite(LED, HIGH)` spune clar ce vrea și merge și pe alte cipuri. Folosește
registrele când ai nevoie de viteză sau când nu există o funcție pentru ce vrei. În lecția
următoare nu va exista niciuna.

---

## Misiune: Cea mai scurtă sclipire

Programul tău are deja funcția `mergi()` din Partea 3 și bara de protecție pe pinul 8, cu
pull-up-ul ei.

- Fă pinul LED-ului să sclipească de **10.000 de ori pe secundă**. Fiecare sclipire e mai
  scurtă de o **microsecundă**. Deci: aprins, imediat stins la loc, apoi o pauză de
  aproximativ 100 de microsecunde. Folosește registrele și lasă în pace ceilalți biți ai
  portului B.
- Mergi încet până la stâncă, cu `mergi(70, 70)`.
- Când bara atinge stânca, oprește roțile. Întreabă `PINB`, între două sclipiri. `BIT_BARA`
  din programul tău e bitul barei, 0.

Uită-te la osciloscop. Poți lărgi și îngusta imaginea cu butoanele lui.

**Rezultat așteptat**

La fiecare 100 de microsecunde apare pe osciloscop un ac atât de subțire, încât trebuie să-l
cauți. Dusty se târăște până la stâncă și se oprește când o atinge. Dacă scrii byte-ul
întreg, Dusty se oprește imediat, în fața unei stânci care nu există.

```found-in
Când totul trebuie să meargă foarte repede, inginerii coboară la registre.
- car: Un laser care caută alte mașini trimite sclipiri de câteva miliardimi de secundă.
- tv: Imaginea de pe un ecran e făcută de pini care se schimbă de milioane de ori pe secundă.
- drone: Motoarele unei drone primesc pulsuri foarte scurte, care trebuie să fie exacte.
```
