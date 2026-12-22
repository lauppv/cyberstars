```message
Ines: Rotirile lui Dusty nu ies niciodată chiar bine. După ceas s-a rotit puțin prea mult, după roți puțin prea puțin. Iar acum are un giroscop. Nu ne ajută asta?
```

Ba da. Dar uită-te ce îți spune giroscopul: cât de **repede** se rotește Dusty. Nu încotro
privește. „46 de grade pe secundă” e răspunsul la altă întrebare decât „Am ajuns deja?”

Totuși, poți ajunge de la una la cealaltă, și ai mai făcut asta în minte.

### De la cât de repede la cât de departe

O mașină merge cu 60 de kilometri pe oră timp de o jumătate de oră. Cât de departe ajunge? La 30
de kilometri. Ai înmulțit cât de repede cu cât timp.

Dusty se rotește cu 46 de grade pe secundă. Într-o jumătate de secundă, asta înseamnă 23 de
grade. Același lucru.

Dar nu se rotește tot timpul cu 46. Mai întâi accelerează, iar la final încetinește. Așa că nu
faci calculul o dată pentru toată rotirea. Îl faci de multe ori, pentru bucățele mici de timp, și
aduni totul:

> direcția = direcția + cât de repede \* cât timp a trecut de data trecută

Într-o sutime de secundă nu se schimbă aproape nimic. Deci pentru fiecare bucățică socoteala e
corectă, și toate bucățelele la un loc sunt și ele corecte.

Uite aceeași idee cu apă. Robinetul se deschide tot mai mult, iar tu vrei să știi cât de plină e
găleata:

```cpp run
float galeata = 0;
unsigned long ultima = 0;

float litriPeSecunda() {
  return millis() / 10000.0;
}

void setup() {
  Serial.begin(9600);
}

void loop() {
  unsigned long acum = millis();
  galeata = galeata + litriPeSecunda() * (acum - ultima) / 1000.0;
  ultima = acum;

  Serial.println(galeata);
  delay(100);
}
```

Nimeni nu măsoară găleata. Programul cunoaște doar robinetul și timpul.

Uită-te la `acum - ultima`. Ești tentat să scrii acolo 0.1, din cauza lui `delay(100)`. Dar și
afișarea durează, și întrebarea pusă giroscopului la fel. Măsoară timpul și ai dreptate, orice ar
face restul programului tău.

### Direcția

Unghiul la care privește Dusty se numește **direcția** lui (în engleză, heading). La început îi
spunem 0. Un sfert de tură la dreapta înseamnă 90. La stânga ar fi -90, pentru că atunci viteza de
rotire e sub zero, iar suma scade singură.

Și când te oprești? Știi că Dusty se mai rotește puțin după ce se opresc motoarele. Oprește-te cu
câteva grade mai devreme. Încearcă, uită-te la rezultat și schimbă numărul.

---

## Misiune: Exact un sfert

Rotește-te pe loc spre dreapta și oprește-te când Dusty s-a rotit **90 de grade**. Poate greși cu
cel mult 4 grade. Adună viteza de rotire ca să știi unde ești.

Când Dusty stă pe loc, trimite direcția o singură dată, așa cum o știe programul tău. Continuă să
aduni până când stă cu adevărat pe loc.

**Rezultat așteptat**

Dusty privește spre dreapta, iar numărul din monitor e aproape de 90.

```found-in
Aduni pași mici și știi unde ești, chiar și fără să te uiți afară.
- plane: Avioanele își adună rotirile, așa că își știu direcția și în interiorul unui nor.
- gamepad: Un gamepad pe care îl înclini adună cât de repede îl rotești.
- robot: Un robot aspirator își ține așa direcția cât timp face curat.
```
