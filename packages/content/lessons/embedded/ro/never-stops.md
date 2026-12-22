```message
Omar: Am cerut un metru. Dusty e la orizont!
Ines: Numără pulsurile, am verificat. Le numără pe toate. Doar că nu-i pasă.
```

Acesta e unul dintre cele mai ciudate buguri din tot cursul. Funcția care numără merge.
Numărul din variabilă e corect. Rândul care așteaptă numărul e corect. Și totuși așteaptă la
nesfârșit.

Ca să înțelegi, trebuie să știi ce se întâmplă cu programul tău înainte să ajungă pe cip.

### Un ajutor prea deștept

Programul care îți traduce codul în limba cipului se numește **compilator**. El nu traduce
cuvânt cu cuvânt. Caută feluri de a face codul mai rapid. Citirea unei variabile din memorie
durează. Așa că, dacă o citești pe aceeași iar și iar, el zice: „știu deja numărul ăsta, de
ce să-l aduc de fiecare dată?”

Privește rândurile acestea cu ochii compilatorului:

```cpp
while (pulsuri < 25) {
}
```

În buclă nu e nimic. Nimeni nu schimbă `pulsuri` aici. Așa că îl citește o dată, vede 0 și
transformă totul în: „dacă acum e mai mic decât 25, rămâi aici pentru totdeauna.”

E ca un om care se uită dimineața pe fereastră, vede că plouă și stă toată ziua în pat,
pentru că plouă. Nimeni nu i-a spus să se mai uite o dată.

### Ce n-are cum să știe

Tu știi că cineva schimbă `pulsuri`: funcția ta de întrerupere, în mijlocul buclei.
Compilatorul nu vede asta. Pentru el, funcția aceea nu e apelată niciodată de nimeni.

Deci trebuie să-i spui. Există un singur cuvânt pentru asta și l-ai folosit în lecția
trecută. Înseamnă: **variabila asta se poate schimba pe la spatele tău, așa că citește-o din
nou de fiecare dată.**

La un astfel de bug, nimic din cod nu e greșit, doar lipsește ceva. Îl poți citi de douăzeci
de ori și nu-l vei găsi, dacă nu știi ce să cauți. Acum știi.

---

## Misiune: Doar un metru

Iată programul. Dusty ar trebui să meargă până a numărat 25 de pulsuri, adică aproximativ un
metru, apoi să se oprească și să trimită numărul. Adaugă cuvântul care lipsește.

**Rezultat așteptat**

Dusty merge cam un metru și se oprește.

```found-in
Valorile care se schimbă pe la spatele programului sunt peste tot în mașinile mici.
- heart: Cipul dintr-un ceas care îți ia pulsul primește fiecare bătaie de inimă printr-o întrerupere.
- coffee: Un aparat de cafea numără turele pompei ca să-ți umple ceașca până la aceeași linie.
```
