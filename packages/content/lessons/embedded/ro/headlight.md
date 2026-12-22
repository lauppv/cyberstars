```message
Omar: Vine o furtună de praf. Când îl acoperă pe Dusty, camera nu mai vede nimic, nici măcar stânca aflată chiar în fața lui.
Ines: Atunci Dusty așteaptă. Se oprește și își aprinde lumina, ca să-l putem găsi. Când revine soarele, merge mai departe.
```

Poți să citești câtă lumină e. Poți să aprinzi o lumină și poți să oprești roțile. Între
ele stă o întrebare la care doar tu poți răspunde: **când e întuneric?**

Senzorul nu îți va spune. Dă 400, apoi 350, apoi 300, și nicăieri nu e un semn pe care să
scrie „de aici încolo e noapte”. Trebuie să tragi tu o linie.

### O linie între două lumi

O astfel de linie se numește **prag**, ca bucata de lemn de sub o ușă. De o parte a lui
ești afară, de cealaltă ești înăuntru. Cu un prag, un număr devine o decizie:

```cpp run temperatureSensor temperature=-30
#define CALDURA A1
#define FRIG 46

void setup() {
  Serial.begin(9600);
}

void loop() {
  if (analogRead(CALDURA) < FRIG) {
    Serial.println("Foarte frig");
  } else {
    Serial.println("Nu e chiar asa rau");
  }
  delay(1000);
}
```

De unde vine 46? Înseamnă -27 de grade, trecute prin formulele din ultimele lecții. Poți
să compari și în grade. Dar dacă ai nevoie doar de decizie, comparația cu numărul brut e
mai rapidă și nu se pierde nimic.

### Cum găsești numărul potrivit?

Îl măsori. Mergi la fața locului, citește senzorul când ai zice „acum e întuneric” și
notează ce arată. Pentru Dusty, Omar s-a uitat la pozele de la ultima furtună și a aflat:
sub **300** nu se mai văd pietrele.

Dă-i numărului un nume la începutul programului. Dacă Omar se răzgândește, îl schimbi
într-un singur loc. Iar cine îți citește codul vede `INTUNERIC`, nu un 300 care ar putea fi
orice.

---

## Misiune: Așteaptă să treacă furtuna

Programul tău are deja gata funcția `mergi()` din Partea 3. Fă-l pe Dusty să meargă
înainte cu `mergi(200, 200)` și verifică senzorul de lumină de vreo zece ori pe secundă:

- Când citirea e sub 300, oprește roțile și aprinde LED-ul.
- Când nu e, stinge LED-ul și mergi.

**Rezultat așteptat**

Vine furtuna și cerul se întunecă. Dusty se oprește și i se aprinde lumina. Furtuna trece,
lumina se stinge și Dusty merge mai departe.

```found-in
Cineva a trebuit să aleagă un număr pentru fiecare dintre acestea.
- lamp: Lămpile de pe stradă se aprind singure când se lasă întunericul.
- car: Multe mașini își aprind farurile la intrarea într-un tunel.
- phone: Telefonul își face ecranul mai întunecat într-o cameră întunecoasă.
```
