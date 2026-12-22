```message
Omar: Tubul de sticlă e gata, iar locul unde avem nevoie de el e la trei metri în față și doi metri la dreapta. Sunt stânci pe drum. Îl duce Dusty până acolo?
```

E cel mai lung drum de până acum și știi tot ce îi trebuie:

- Fiecare parte are un pin de direcție și un pin de viteză. Alege întâi direcția.
- Un motor rămâne cum l-ai lăsat. Se oprește doar când îi spui tu.
- `analogWrite(pin, 0 ... 255)` stabilește puterea. Pe pin, asta înseamnă pornit și
  oprit foarte repede, adică PWM.
- Ambele părți înainte: drept. Una înapoi: întoarcere pe loc. Una mai lentă: o curbă.
- Drumul este viteza înmulțită cu timpul, la fel și un unghi.
- `mergi(stanga, dreapta)` ascunde patru linii în spatele a două numere.

Și numerele de care ai nevoie:

- la putere maximă, Dusty merge 0,9 metri pe secundă
- la o putere de 100, pe loc, se rotește cu 46 de grade pe secundă

### Întâi desenează harta

Înainte să scrii cod, desenează asta pe hârtie. Dusty stă jos și privește în sus.

```text
        stanca
                        tinta     stanca
         |------------->
         |
         |      stanca
         |
       Dusty
```

E o stâncă chiar în spatele colțului, una între Dusty și țintă și una chiar în spatele
țintei. Deci nu tăia colțul și nu merge prea departe.

Planifică mișcările și calculează fiecare timp. Cât durează trei metri la puterea pe care
o alegi? Alege o putere nu prea mare. O să mergi mai încet, dar greșelile vor fi mai mici.

Apoi scrie programul mișcare cu mișcare. Rulează-l după fiecare și treci mai departe doar
când Dusty stă unde vrei tu.

---

## Misiune: Prima livrare

1. Mergi până la locul aflat **la trei metri în față și doi metri la dreapta**, fără să
   atingi vreo stâncă. Ține lumina stinsă cât timp merge Dusty.
2. Oprește-te acolo.
3. Fă lumina să clipească de **trei ori**, câte 200 de milisecunde de fiecare dată, ca să anunți
   că tubul a ajuns. După aceea lumina rămâne stinsă.

**Rezultat așteptat**

Dusty merge până la locul cerut, se oprește și clipește de trei ori.

```found-in
Roboții care duc lucruri dintr-un loc în altul sunt deja la treabă.
- robot: În unele spitale, roboți mici duc medicamente dintr-un salon în altul.
- forklift: În depozitele mari, mașini fără șofer cară cutii toată noaptea.
- plant: Roboții din sere merg printre rânduri și duc apă plantelor.
```
