```message
Omar: Programul caută stânci, le găsește și se oprește. L-am citit de trei ori, e corect! Și totuși Dusty a intrat într-una. Cum e posibil?
```

Uneori fiecare linie e corectă, iar programul e greșit. Atunci greșeala nu e în ce face
programul. E în **momentul** în care o face.

### Mersul cu ochii închiși

Un program se uită la lume doar în momentul în care apelează `distanta()`. Între două
priviri, Dusty e orb. Merge mai departe cu ultimul lucru pe care îl știa, ca un om care
merge cu ochii închiși și îi deschide din când în când.

Cât de periculos e? Poți calcula:

> drumul făcut pe orbește = viteză \* timpul dintre două priviri

La o putere de 200, Dusty merge vreo 70 de centimetri pe secundă. Dacă privește de zece
ori pe secundă, e orb pe 7 centimetri. E în regulă. Dacă privește o dată la două secunde,
e orb pe 1,4 metri. O stâncă ce era „destul de departe” la ultima privire poate fi în
spatele botului lui Dusty la următoarea.

Deci distanța la care frânezi și timpul dintre două priviri sunt legate. Nu poți alege una
fără cealaltă. Întreabă-te: dacă Dusty privește **chiar înainte** de limită și vede că
totul e în regulă, cât mai merge până privește din nou?

### Unde se duce timpul?

Timpul dintre două priviri este timpul unei ture întregi din `loop()`. Tot ce e în ea
contează: fiecare `delay`, dar și măsurarea, afișarea și așteptarea unui ecou. Citește
bucla și adună, cum ai făcut cu modelul luminii.

`delay` e pus acolo adesea dintr-un motiv bun, cum ar fi „nu vreau atâtea linii în
monitor”, și nimeni nu se gândește ce le face celorlalte părți ale programului.

---

## Misiune: Deschide ochii mai des

Acesta e programul. Dusty ar trebui să se oprească înaintea stâncii, la orice distanță.
Află de ce frânează prea târziu și repară. Un număr e de ajuns. Lasă viteza și limita de
50 de centimetri așa cum sunt.

**Rezultat așteptat**

Dusty se oprește în fața stâncii de fiecare dată, oriunde ar fi ea.

```found-in
Cât de des te uiți e la fel de important ca ce vezi.
- car: Un șofer care se uită la telefon două secunde merge pe orbește jumătate de stradă.
- heart: Un aparat din spital ascultă inima de sute de ori pe secundă.
- plane: Radarul unui aeroport se rotește tot timpul, pentru că avioanele nu așteaptă.
```
