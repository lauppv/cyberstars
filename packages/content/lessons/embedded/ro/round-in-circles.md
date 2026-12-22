```message
Omar: Am cerut doar trei secunde drept înainte. Dusty dansează! Se tot învârte în același loc.
Ines: Motoarele sunt bune, le aud pe amândouă. Programul e al meu, l-am scris azi-noapte la ora două.
```

Programele scrise la două noaptea au un fel special de bug. Totul în ele pare corect. Numele sunt
bune, numerele sunt bune, iar ochii tăi trec de cinci ori peste locul greșit fără să se oprească.

### Citește ce îți spune roverul

Cel mai bun indiciu e mereu felul în care merge prost ceva. Dusty nu stă pe loc și nici nu merge într-un
cerc mare. Se întoarce **pe loc**. Știi de acum două lecții când se întâmplă asta: o parte merge înainte
și cealaltă înapoi, cu aceeași putere.

Deci ambele viteze trebuie să fie bune. Ce mai rămâne?

Uită-te la placă în timp ce rulează programul. Lângă fiecare motor poți citi în ce sens merge și cât de
repede. Placa arată ce fac pinii cu adevărat, nu ce a vrut cineva să facă. Compar-o cu codul, pin cu
pin. Care pin nu face ce ar trebui?

### Linii copiate

Multe bug-uri de felul ăsta se nasc la fel. Scrii o linie pentru partea stângă. Partea dreaptă are nevoie
de aproape aceeași linie, așa că o copiezi și apoi schimbi numele. Iar din când în când uiți să îl
schimbi.

Compilatorul nu te poate ajuta. Linia e C corect, doar că face altceva decât trebuie. Ce te ajută e să
scrii codul pentru perechi tot în perechi, una sub alta, și să îl citești în jos, nu de-a latul:

```cpp
pinMode(DIR_STANGA, OUTPUT);
pinMode(DIR_DREAPTA, OUTPUT);
```

Citește în jos numele din fiecare pereche: stânga, dreapta, stânga, dreapta. Dacă vezi stânga, stânga,
l-ai găsit.

---

## Misiune: Drept înainte

Acesta e programul de azi-noapte. Dusty ar trebui să meargă drept înainte trei secunde, apoi să se
oprească. Găsește ce e greșit și repară. Un singur cuvânt e de ajuns.

**Rezultat așteptat**

Ambele părți merg înainte. Dusty merge puțin sub doi metri, drept.

```found-in
O linie copiată în care un cuvânt a rămas neschimbat e unul dintre cele mai des întâlnite bug-uri.
- car: Piesele din stânga și din dreapta ale unei mașini sunt adesea aproape la fel și ușor de încurcat.
- plane: Doi oameni verifică firele unui avion, pentru că o singură pereche de ochi nu ajunge.
```
