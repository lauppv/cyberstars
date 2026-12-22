```message
Omar: Până acum, Dusty a mers de fiecare dată unde i-am spus noi. Dar dacă în fața lui e o stâncă? Încă nu poate să vadă.
Ines: Dar poate să simtă! Are o bară de protecție pe bot.
```

Bara de protecție stă în fața roverului și are un întrerupător în spatele ei. Când bara atinge o
stâncă, întrerupătorul se închide. Pentru cip e un buton ca oricare altul. Doar că de data asta
nu îl apasă niciun deget. Îl apasă lumea.

```wiring
8 <- OUT
4 -> DIR
5 -> SPEED
7 -> DIR
6 -> SPEED
```

Pinul 8 merge exact ca butonul: se leagă la masă când bara atinge ceva. Deci are nevoie de un
pull-up, iar `LOW` înseamnă „ating o stâncă”.

### Roți de împrumut

Cunoști `inainte()` și `opreste()`. Dar o bară de protecție ajută doar dacă Dusty atinge stânca
încet, iar mersul încet e ceva ce `inainte()` nu poate face. O să înveți cum în partea următoare
a cursului. Pentru azi, două funcții mici sunt deja în programul tău. Nu trebuie să înțelegi ce
e în ele. Doar le apelezi:

- `mergiIncet()` îl face pe Dusty să meargă încet înainte
- `opresteRotile()` îl face să se oprească

Observă că `mergiIncet()` nu așteaptă. Pornește roțile și se întoarce imediat. Roțile se învârt
mai departe cât timp programul tău face altceva, până când cineva apelează `opresteRotile()`.
La lumină era la fel: o aprindeai și rămânea aprinsă.

### Mergi și privește, tot timpul

Iată un plan care sună bine și nu e bun:

```cpp
mergiIncet();
delay(3000);
opresteRotile();
```

Timp de trei secunde, cipul doar așteaptă. Dacă stânca vine după o secundă, Dusty împinge în ea
încă două, și nimeni nu citește bara. Cât de departe e stânca? Nu știm, deci niciun număr din
acel `delay` nu e bun.

Când nu poți ști cât durează ceva, nu aștepta un timp. Așteaptă lucrul în sine. `loop()` rulează
de mii de ori pe secundă, deci poate întreba bara de fiecare dată și poate răspunde în mai puțin
de o milisecundă.

La viteza asta, o atingere nu strică nimic. Peste vreo 30 de centimetri pe secundă, aceeași
atingere ar fi o lovitură și nicio bară de protecție nu mai ajută.

---

## Misiune: Stop la atingere

Lasă-l pe Dusty să meargă încet înainte. Imediat ce bara atinge o stâncă, oprește roțile și
ține-le oprite.

Stânca e la altă distanță în fiecare test, așa că nu te baza pe timp.

**Rezultat așteptat**

Dusty merge până la stâncă, o atinge ușor și stă pe loc.

```found-in
Să simți lumea atingând-o e simplu și încă merge foarte bine.
- robot: Un robot de aspirat are o bară în față și se întoarce când atinge un scaun.
- printer: O imprimantă 3D află unde i se termină cursa când atinge un întrerupător mic.
- door: Ușa unui lift se deschide la loc când îi atinge ceva marginea.
```
