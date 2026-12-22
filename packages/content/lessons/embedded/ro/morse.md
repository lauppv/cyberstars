```message
Ines: Vești proaste, radioul va fi oprit o oră, cât îl testez. Poate Dusty să ne spună totuși că e bine?
Omar: Bunicul meu a fost marinar. Trimitea scrisori întregi cu o lampă!
Ines: Numai că o lampă e mică, iar camera care îl urmărește pe Dusty e departe. Fă-l pe Dusty să și înainteze puțin la fiecare clipire. O cameră nu poate rata un rover care se mișcă.
```

Omar vorbește despre **codul Morse**. Cu mult înainte ca radioul să poată duce o voce, oamenii
trimiteau cuvinte ca semnale scurte și lungi. Fiecare literă are tiparul ei. Un S înseamnă trei
scurte, un O înseamnă trei lungi. O lumină e tot ce îți trebuie.

### Aceleași patru linii, iar și iar

O literă ca S are trei clipiri. Scrisă cum știi tu, înseamnă douăsprezece linii, și toate spun
același lucru. Un cuvânt ar lua o sută. Nimeni nu vrea să citească așa ceva și nimeni nu vrea
să repare când un număr e greșit.

În C ai scrie o funcție, și poți face la fel și aici. O funcție poate conține `digitalWrite` și
`delay`, ca orice alt cod:

```cpp run led
#define LED 13

void clipeste(int catTimp) {
  digitalWrite(LED, HIGH);
  delay(catTimp);
  digitalWrite(LED, LOW);
  delay(200);
}

void setup() {
  pinMode(LED, OUTPUT);
  clipeste(200);
  clipeste(200);
  clipeste(200);
}

void loop() {
}
```

Asta e litera S. `clipeste` se ocupă de pin, iar restul programului spune doar ce ne
interesează: scurt, scurt, scurt. Dacă într-o zi ai nevoie de o lumină pe alt pin, schimbi
într-un singur loc. Dacă vrei ca roțile să se învârtă la fiecare clipire, schimbi tot într-un
singur loc: `clipeste`.

Observă că `clipeste` așteaptă puțin și **după** ce se stinge lumina. Fără asta, trei clipiri
ar arăta ca una lungă.

### Două feluri de pauză

Morse are nevoie de două pauze diferite. Între clipirile unei litere, pauza e scurtă. Între
două litere e mai lungă, altfel nimeni nu își dă seama unde se termină o literă și unde începe
următoarea:

```signal
caption: E este o clipire scurtă, T este o clipire lungă. Pauza mai lungă spune: literă nouă
LED: HIGH [200ms], LOW [600ms], HIGH [600ms], LOW 200ms
```

Uită-te la pauza de după E: trebuie să aibă 600 de milisecunde în total. Dar `clipeste` a
așteptat deja 200 din ele. Câte mai ai tu de adăugat?

---

## Misiune: Un cuvânt din lumină

Trimite cuvântul **OK** cu lumina lui Dusty, o singură dată, imediat după pornire:

- O înseamnă lung, lung, lung
- K înseamnă lung, scurt, lung

O clipire scurtă durează 200 de milisecunde, una lungă 600. Între două clipiri ale unei litere
sunt 200 de milisecunde de întuneric, iar între cele două litere sunt 600. După cuvânt, lumina
rămâne stinsă.

Roțile lui Dusty se învârt înainte cât timp lumina e aprinsă și stau pe loc cât timp e
întuneric. Deci o clipire lungă înseamnă un drum lung, iar una scurtă, un drum scurt. La câțiva
metri în față e o stâncă: un Dusty care nu se oprește pe întuneric intră direct în ea.
Funcțiile pentru roți din primele lecții sunt la sfârșitul programului tău.

**Rezultat așteptat**

Trei clipiri lungi, o pauză, apoi lung, scurt, lung, iar Dusty înaintează la fiecare. După 4,6
secunde cuvântul s-a terminat și Dusty stă pe loc, în fața stâncii.

```found-in
Codul Morse e vechi, dar încă e folosit.
- ship: Navele au și azi lămpi de semnalizare, pentru zilele când radioul trebuie să tacă.
- plane: Stațiile radio care ghidează avioanele își trimit numele scurt în cod Morse.
- phone: Pe unele telefoane se poate scrie în Morse, pentru oamenii care nu pot folosi o tastatură.
```
