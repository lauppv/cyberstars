```message
Omar: Drumul a fost făcut de oameni care habar n-aveau de linii drepte. După duna următoare se răsucește ca un tirbușon. Dusty a zburat din prima curbă.
```

Imaginează-ți că mergi cu bicicleta pe stradă. O porțiune lungă și dreaptă, apoi un colț strâns. Ce
faci înainte de colț? Frânezi. Nu pentru că nu știi să virezi. Frânezi pentru că o bicicletă rapidă
are nevoie de mult loc ca să întoarcă.

Dusty nu frânează. Merge peste tot cu aceeași putere. Într-o curbă strânsă, linia îi fuge de sub
bot, iar virarea nu ține pasul.

### Două soluții

Ai putea merge încet tot timpul. Atunci Dusty trece de fiecare colț. Iar pe porțiunile drepte îi
trebuie până mâine.

Sau încetinești doar acolo unde e nevoie. Dar de unde știe Dusty că vine o curbă? Nu poate vedea
înainte. Vede o singură pată.

Totuși știe ceva: **cu cât a greșit**. Pe o linie dreaptă, eroarea e aproape de 0. Într-o curbă
crește. Deci lasă eroarea să hotărască și viteza:

> putere = puterea maximă - mărimea erorii \* frână

Pe porțiunea dreaptă nu se scade nimic. Într-o curbă, cu cât Dusty alunecă mai mult în afară, cu
atât merge mai încet. Și cu cât merge mai încet, cu atât își găsește mai ușor drumul înapoi.

Mărimea erorii înseamnă: fără semnul ei. La stânga sau la dreapta, tot greșit e. Știi funcția pentru
asta.

```cpp run
#define MAXIM 150
#define FRANA 0.3

void setup() {
  Serial.begin(9600);
  for (int eroare = -400; eroare <= 400; eroare = eroare + 100) {
    float putere = MAXIM - abs(eroare) * FRANA;
    Serial.print(eroare);
    Serial.print(" putere ");
    Serial.println(putere, 0);
  }
}

void loop() {
}
```

Arată ca un munte: putere maximă la mijloc și mai puțină pe ambele părți.

### Tot destulă virare

Când viteza scade, virarea rămâne la fel de puternică. La o eroare de 400, Dusty poate să meargă
înainte cu doar 30 și să vireze cu 80. Atunci o parte se învârte înainte, iar cealaltă **înapoi**.
Exact asta vrei. Se rotește aproape pe loc, până prinde iar marginea.

Două numere, virarea și frâna, și amândouă schimbă felul în care merge Dusty. Schimbă doar câte unul
o dată, altfel nu știi care te-a ajutat.

---

## Misiune: Tirbușonul

Urmează marginea din dreapta până la capătul liniei. Are porțiuni lungi și drepte, și curbe atât de
strânse încât le-ai putea desena în jurul unui cauciuc de mașină. Ai **18 secunde** pentru mai mult
de **6 metri**.

**Rezultat așteptat**

Repede pe porțiunile drepte, încet în curbe, și niciodată mult timp în afara liniei.

```found-in
Încetinește când devine greu: mașinile bune fac la fel ca șoferii buni.
- train: Un tren modern care se înclină în curbe tot frânează înainte de una strânsă.
- printer: O imprimantă 3D încetinește la colțuri, altfel ar ieși rotunjite.
- car: O mașină care se conduce singură frânează înainte de curbă și accelerează după ea.
```
