```message
Omar: Ăsta e locul de care mi-a fost frică. Stânci peste tot și nu am nicio hartă. Își poate găsi Dusty singur drumul?
Ines: Eu nu mă pot uita. Spune-mi când s-a terminat.
```

Uite ce știi să faci acum:

- Un puls de 10 microsecunde pe `TRIG` întreabă, iar `pulseIn(ECHO, HIGH)` aude răspunsul.
- 58 de microsecunde sunt un centimetru, pentru că sunetul merge până acolo și se întoarce.
- Vreo 650 de centimetri înseamnă „nu am auzit nimic”. Folosește un tip care are loc
  pentru acest număr.
- Privește, hotărăște, acționează, din nou. Des, pentru că între două priviri Dusty e orb.
- Viteza poate urma distanța.

### O regulă simplă e de ajuns

Cum trece un rover printr-un câmp de stânci fără hartă? Cu o singură regulă mică, iar și
iar:

- Drumul e liber? Mergi.
- E ceva aproape? Rotește-te pe loc până când drumul e liber.

Asta e tot. Nu găsește drumul cel mai scurt și nu știe încotro merge. Dar nu se blochează
și nu atinge nimic. Primii roboți aspiratori curățau case întregi cu o regulă nu cu mult
mai deșteaptă.

### Două lucruri la care să te gândești

**Cât de aproape e aproape?** Dusty are nevoie de loc pentru bot când se rotește. Colțurile
lui ies în afară. Dacă așteaptă până când o stâncă e la 20 de centimetri, s-ar putea să o
atingă când se rotește. O jumătate de metru sau mai mult îi dă loc.

**Rotește-te mereu în aceeași parte.** Dacă Dusty se rotește la dreapta la o privire și la
stânga la următoarea, poate rămâne între două stânci, clătinând din cap la nesfârșit.
Alege o parte și rămâi la ea.

Nu trebuie să știi cât să te rotești. Te rotești puțin, privești, te mai rotești puțin,
privești. Regula face asta singură, dacă fiecare tură e scurtă.

---

## Misiune: Prin câmp

Lasă-l pe Dusty să meargă printr-un câmp de stânci timp de **20 de secunde**. Trebuie să
meargă cel puțin **șapte metri** și nu are voie să atingă nicio stâncă. Fiecare test are
alt câmp.

**Rezultat așteptat**

Dusty se strecoară printre stânci și nu se oprește niciodată pentru mult timp.

```found-in
Regulile simple, urmate de multe ori pe secundă, pot părea aproape inteligente.
- robot: Primii roboți aspiratori doar mergeau, simțeau un perete, se roteau puțin și mergeau mai departe.
- toy: Roboții mici de jucărie se descurcă pe o masă cu o singură regulă: niciodată peste margine.
- tractor: Un robot de tuns iarba tunde o grădină întreagă cu linii drepte și întoarceri.
```
