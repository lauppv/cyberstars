```message
Omar: Ar trebui să-mi fac griji? Cafeaua mea e rece, iar eu stau într-un birou încălzit. Cum o fi pentru Dusty acolo, afară?
Ines: Destul de frig cât să-i înghețe roțile. În motoare e unsoare, iar sub -30 de grade se face tare ca untul scos din frigider. Dimineața Dusty trebuie să aștepte până se mai încălzește.
```

Senzorul de temperatură este o piesă mică și neagră cu trei picioare. Nu pare nimic
special. Înăuntru face o tensiune care crește când se încălzește.

```wiring
A1 <- OUT
```

Poți să îi citești pinul și poți să transformi citirea în volți. Lipsește un pas: de la
volți la grade. Cum afli ce tensiune înseamnă ce temperatură?

### Citește documentația

Fiecare piesă pe care o poți cumpăra are un document de la cei care au făcut-o, **fișa
tehnică** (în engleză, data sheet). Poate avea două pagini sau două sute. Nimeni nu o
citește pe toată. Cauți rândul de care ai nevoie. Pentru senzorul lui Dusty, un TMP36,
rândul spune:

```text
La 0 grade:              0.5 V
Fiecare grad:            0.01 V in plus
```

Deci la 0 grade măsori 0,5 volți. La 1 grad sunt 0,51, la 10 grade 0,60, iar la 10 grade
**sub** zero sunt 0,40.

De ce nu începe de la 0 volți? Pentru că atunci nu ar putea spune „minus”. Un pin nu poate
măsura o tensiune sub zero, iar pe Marte e mai mereu sub zero. Așa că producătorii au
mutat totul în sus cu o jumătate de volt.

### Întoarce regula

Documentul îți spune cum ajungi de la grade la volți. Ție îți trebuie drumul înapoi. Fă
aceiași pași în sens invers:

1. scade cei 0,5 care au fost adunați
2. vezi de câte ori intră 0,01 în ce a rămas

Iată calculul pentru alt senzor, din sertarul lui Ines. Fișa lui spune: 1 volt la 0 grade
și cu 0,02 volți mai mult pentru fiecare grad. Cât de cald e când măsori 1,5 volți?

```cpp run
float gradeDela(float volti) {
  return (volti - 1.0) / 0.02;
}

void setup() {
  Serial.begin(9600);
  Serial.println(gradeDela(1.0));
  Serial.println(gradeDela(1.5));
  Serial.println(gradeDela(0.6));
}

void loop() {
}
```

0, 25 și -20 de grade. Încearcă mereu o astfel de funcție cu o valoare pe care o știi.
Fișa spune că 1 volt înseamnă 0 grade, iar primul rând e 0. Bun. Dacă nu ar fi, ai căuta
greșeala aici, nu mai târziu, pe Marte.

### De ce contează numărul corect

Dusty ia decizii cu acest număr. Dacă formula ta uită jumătatea de volt, -40 de grade iese
+10, iar Dusty pornește cu motoarele înghețate. Un număr greșit nu arată doar prost pe
ecranul lui Omar. Dusty îl crede.

---

## Misiune: Grade pentru Omar

Programul tău are deja gata funcția `mergi()` din Partea 3. O dată pe secundă:

- trimite temperatura în grade Celsius. Doar numărul, câte unul pe rând. Una sau două
  cifre după virgulă sunt de ajuns.
- când e mai cald de -30 de grade, mergi înainte cu `mergi(200, 200)`. Când nu e, oprește
  roțile.

**Rezultat așteptat**

Într-o zi obișnuită, lângă Dusty citești cam -20, iar el merge. E mai frig decât în
congelatorul din bucătăria ta. Într-o dimineață rece, Dusty așteaptă, iar numerele cresc.
Când trec de -30, pornește.

```found-in
Fișa tehnică e primul lucru pe care îl deschide un inginer, înainte de orice cod.
- fridge: Frigiderul își măsoară propria temperatură cu un senzor mic ca acesta.
- car: Numărul pentru „afară” dintr-o mașină vine de la un senzor de lângă bara din față.
- fan: Calculatorul măsoară cât de fierbinte îi e cipul și își învârte ventilatorul mai repede.
```
