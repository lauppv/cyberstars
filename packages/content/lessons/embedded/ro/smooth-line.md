```message
Ines: Merge! Dar se leagănă atât de tare că mi se face rău de mare doar uitându-mă la el. Și merge încet. Stația se închide la șase.
```

„Prea la stânga” și „prea la dreapta”. Cu doar două răspunsuri, poți face doar două lucruri, și
amândouă sunt mereu prea mult. Dar uită-te ce îți spune de fapt senzorul.

### O jumătate de pată

Senzorul se uită la o pată, nu la un punct. Când pata e jumătate pe linie și jumătate pe nisip, vede
ceva între întuneric și lumină:

```text
toata pe nisip        cam  82
jumatate-jumatate     cam 512
toata pe linie        cam 942
```

Deci numărul nu spune doar **dacă** ai greșit. Spune și **cu cât**. 512 înseamnă perfect: exact pe
margine. 600 înseamnă puțintel prea la stânga. 900 înseamnă mult.

Și ce faci cu o eroare care are o mărime? Știi deja. Ai făcut asta cu direcția.

> eroare = citire - 512
>
> virare = eroare \* tărie

### O tărie mică

La direcție, erorile erau de 3 sau 10. Aici ajung până la 430. Deci de data asta tăria trebuie să
fie mult mai mică, sub 1. Cât? Gândește invers. Când eroarea e cât se poate de mare, câtă virare
vrei? Dacă vrei 80, atunci 80 / 430 e cam 0,2.

```cpp run
#define TARIE 0.2

void setup() {
  Serial.begin(9600);
  for (int citire = 82; citire <= 942; citire = citire + 86) {
    float virare = (citire - 512) * TARIE;
    Serial.print(citire);
    Serial.print(" stanga ");
    Serial.print(100 + virare, 0);
    Serial.print(" dreapta ");
    Serial.println(100 - virare, 0);
  }
}

void loop() {
}
```

Citește de sus în jos. Pe nisip, partea dreaptă e puternică, și Dusty virează la stânga. Pe linie e
invers. La mijloc sunt egale. Niciun salt, nicăieri.

Pentru că `TARIE` are punct, virarea trebuie să fie `float`. Cu un `int`, erorile mici ar fi tăiate
la 0, și Dusty nu le-ar vedea.

---

## Misiune: Înainte să se închidă stația

Urmează marginea din dreapta a liniei, mai mult de **7 metri**, în **20 de secunde**. Nu reușești
în ritm de plimbare și nu reușești nici dacă te legeni.

**Rezultat așteptat**

Dusty alunecă de-a lungul marginii ca pe șine.

```found-in
Jumătate acoperit, jumătate nu: atât ajunge ca să urmezi foarte exact o margine.
- printer: O mașină de tipărit urmează marginea hârtiei, ca imaginea să iasă la locul ei.
- train: Roțile unui tren sunt teșite, iar asta le aduce mereu înapoi la mijloc.
- car: O mașină care își ține banda măsoară cât de departe e de linie, nu doar dacă a atins-o.
```
