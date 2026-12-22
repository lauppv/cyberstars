```message
Ines: Pe spatele lui Dusty e un buton. L-am folosit la teste aici, pe Pământ: Dusty mergea doar cât timp îl țineam apăsat, deci nu putea să fugă de mine. Îl poți face să meargă din nou așa? Dacă funcționează în simulator, o să știu că firul a supraviețuit.
```

Până acum, Dusty doar a vorbit și a mers. A aprins o lumină, a trimis cuvinte și a mers pe unde
i-a spus programul tău, fără să se uite. Azi ascultă pentru prima dată. Un buton e cel mai
simplu senzor care există: e apăsat sau nu e.

```wiring
12 <- OUT
13 -> +
```

### Ce face un buton?

Într-un buton sunt două bucăți de metal. Când apeși, se ating și curentul poate trece. Când îi
dai drumul, se despart. Atât.

Butonul lui Dusty stă între pinul 12 și **masă**, locul cu 0 volți. Deci când îl apeși, pinul
12 e legat la 0 volți. Pinul citește `LOW`.

Și când nu apasă nimeni? Atunci pinul nu e legat la nimic. Nu are niciun motiv să fie LOW, dar
nici să fie HIGH. Trebuie să îi dăm noi unul. Cipul are înăuntru un mic ajutor exact pentru
asta: o legătură slabă la 5 volți, numită **pull-up**. Ea trage pinul în sus, la HIGH, când nu
mai e nimic altceva acolo. Butonul e mult mai puternic, deci o apăsare câștigă.

Pornești ajutorul prin modul pinului:

```cpp
pinMode(BUTON, INPUT_PULLUP);
```

Așa că ține minte, pentru că la început pare pe dos:

| Butonul e | Pinul citește |
| --------- | ------------- |
| apăsat    | `LOW`         |
| neapăsat  | `HIGH`        |

### Citirea pinului

`digitalRead(pin)` se uită la pin **chiar acum** și îți dă `HIGH` sau `LOW`. Rulează exemplul
și, cât timp merge, ține apăsat cu mouse-ul butonul de pe placă:

```cpp run button 20s
#define BUTON 12

void setup() {
  pinMode(BUTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  if (digitalRead(BUTON) == LOW) {
    Serial.println("Apasa cineva");
  } else {
    Serial.println("Nu e nimeni aici");
  }
  delay(500);
}
```

Cipul nu poate aștepta singur un buton. Se uită o dată și merge mai departe. Ca să observe o
apăsare, trebuie să se uite iar și iar, și pentru asta există `loop()`. Aici se uită de două
ori pe secundă. Dacă apeși foarte repede între două priviri, Dusty ratează apăsarea.

---

## Misiune: Ține apăsat ca să meargă

Fă butonul să îl conducă pe Dusty. Cât timp cineva ține butonul apăsat, Dusty merge înainte cu
LED-ul aprins, ca să vadă toată lumea că se mișcă. Imediat ce îi dă drumul, Dusty se oprește și
LED-ul se stinge.

Funcțiile pentru roți din primele lecții sunt la sfârșitul programului tău: `inainte()` și
`opreste()` sunt tot ce îți trebuie. În față e o stâncă. Ține butonul apăsat ca să mergi până
aproape de ea și dă-i drumul la timp.

Ar trebui să fie un `delay` în programul ăsta? Gândește-te ce fac roțile cât timp cipul
așteaptă.

**Rezultat așteptat**

Dusty ascultă de degetul tău: merge cu lumina aprinsă cât timp apeși și stă pe loc cu lumina
stinsă când nu apeși.

```found-in
Butoanele care merg doar cât le ții apăsate sunt peste tot în jurul tău.
- car: Claxonul unei mașini sună doar cât îl apeși.
- fridge: Ușa frigiderului apasă un buton ascuns, iar lumina se stinge când se închide.
- drill: O bormașină se oprește imediat ce îi dai drumul, ca să nu se rănească nimeni.
```
