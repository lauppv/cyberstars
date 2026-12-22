```message
Omar: Dusty stă în fața unui zid de piatră. Există o ieșire într-o parte, dar poza e întunecată și nu pot spune în care. Stânga sau dreapta?
```

Tu nu știi, Omar nu știe, și niciun număr din programul tău nu poate fi bun pentru ambele.
Dar Dusty poate afla. Ce ai face la un perete, pe întuneric? Ai pipăi la stânga, ai pipăi
la dreapta și apoi ai merge unde e mai mult loc.

### Senzorul privește doar înainte

Senzorul lui Dusty nu se poate roti. E fixat pe bot. Deci, ca să privească la stânga, tot
roverul trebuie să se întoarcă spre stânga. Durează câteva secunde, dar pe loc e sigur.

Planul are patru pași:

1. întoarce-te la stânga, măsoară și **păstrează** numărul
2. întoarce-te la dreapta, măsoară și păstrează și numărul acesta
3. compară-le pe cele două
4. mergi spre partea cu numărul mai mare

Pașii 1 și 2 au nevoie de două variabile. Nu poți compara un număr pe care nu l-ai
păstrat.

```cpp run distanceSensor rock=2
#define TRIG 9
#define ECHO 10

long distanta() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  Serial.begin(9600);

  long prima = distanta();
  delay(1000);
  long aDoua = distanta();

  if (aDoua < prima) {
    Serial.println("Ceva se apropie");
  } else {
    Serial.println("Nu se apropie nimic");
  }
}

void loop() {
}
```

### Încotro privesc acum?

Aici se pierd cei mai mulți, așa că ia o hârtie și desenează-l pe Dusty cu o săgeată în
loc de bot. La început privește înainte. După un sfert de tură la stânga, privește la
stânga. Cât trebuie să se întoarcă pentru a privi la **dreapta**? Nu un sfert. De la
stânga la dreapta e o jumătate de tură.

Iar la final, când știi care parte e mai bună, unde e botul? Poate că privește deja spre
partea bună și poți porni direct. Sau trebuie să se rotească înapoi până la capăt.

O putere de 100 îl rotește pe Dusty cu 46 de grade pe secundă, deci un sfert de tură are
1957 de milisecunde. Așteaptă o clipă după fiecare întoarcere, înainte să măsori, ca Dusty
să stea pe loc.

---

## Misiune: Stânga sau dreapta?

Lasă-l pe Dusty să privească la stânga și la dreapta, câte un sfert de tură. Apoi mergi
**un metru** spre partea cu mai mult loc și oprește-te. La putere maximă, Dusty merge 0,9
metri pe secundă.

Într-un test ieșirea e la stânga, în celălalt e la dreapta.

**Rezultat așteptat**

Dusty privește în ambele părți, se întoarce spre cea liberă și iese.

```found-in
Măsoară în multe direcții și compară: așa își găsesc mașinile drumul.
- robot: Un aspirator robot măsoară de jur împrejur și construiește o hartă a casei tale.
- car: Mașinile care merg singure rotesc un laser ca să vadă în toate părțile.
- headphones: Și urechile tale compară. Un sunet din stânga ajunge întâi la urechea stângă.
```
