```message
Ines: Agențiile spațiale țin adesea pe Pământ un geamăn al roverului, ca să încerce programele înainte să plece în spațiu. Am pus întrerupătorul tău pe geamănul lui Dusty: o apăsare și merge, următoarea apăsare și se oprește.
Ines: Azi am apăsat o dată, iar el a pornit și s-a oprit singur. Apoi nu s-a mai oprit și era cât pe ce să lovească o stâncă!
Omar: Dar în simulatorul tău mergea perfect.
Ines: Simulatorul a fost prea bun cu tine. Butoanele adevărate tremură.
```

Ines are dreptate și e timpul să îți spunem. În lecțiile trecute, butonul de pe ecranul tău era
perfect. Unul adevărat nu e, iar de acum încolo nici al lui Dusty nu mai este.

### Ce se întâmplă de fapt într-un buton

Lasă o minge să cadă pe podea. Nu se oprește imediat. Mai sare de câteva ori, din ce în ce mai
puțin, până stă nemișcată. Cele două bucăți de metal din buton fac la fel. Când se lovesc una
de alta, sar înapoi și se ating iar de câteva ori, foarte repede. Spunem că **butonul tremură**
(în engleză, bouncing). După câteva miimi de secundă s-a terminat.

Tu nu simți nimic. Dar un cip care se uită la pin de o sută de mii de ori pe secundă vede
fiecare săritură:

```signal
caption: O apăsare, așa cum o vede cipul
step: Apeși o dată. Pinul nu trece pe LOW o singură dată, ci tremură câteva milisecunde
BUTON: HIGH 2ms, LOW 200us, HIGH 300us, LOW 400us, HIGH 200us, LOW 300us, HIGH 200us, LOW [6ms]
step: Dusty numără fiecare trecere de la HIGH la LOW. O apăsare a devenit patru
BUTON: HIGH 2ms, LOW [200us], HIGH 300us, LOW [400us], HIGH 200us, LOW [300us], HIGH 200us, LOW [6ms]
```

Vezi cu ochii tăi. Apasă o dată, încet, și uită-te la număr. Fă asta de câteva ori:

```cpp run button 20s
#define BUTON 12

int anterior = HIGH;
int schimbari = 0;

void setup() {
  pinMode(BUTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  int acum = digitalRead(BUTON);
  if (acum != anterior) {
    schimbari++;
    Serial.println(schimbari);
  }
  anterior = acum;
}
```

O apăsare și o eliberare ar trebui să fie două schimbări. Ție câte ți-au ieșit?

### Leacul e răbdarea

Cum scoți un singur răspuns din ceva care tremură? Aștepți până se liniștește. Aici tremuratul
durează mai puțin de 5 milisecunde, iar un deget nu poate apăsa de două ori în 20. Așa că:

1. Vezi o schimbare.
2. Nu o crede încă. Așteaptă 20 de milisecunde.
3. Acum pinul e liniștit. Citește-l **din nou**. A doua citire e cea care contează.

E ca atunci când îi pui o întrebare unui prieten somnoros. Primul răspuns e doar un mormăit.
Aștepți puțin și întrebi din nou. Programatorii numesc asta **debouncing**.

De ce 20 și nu 2000? Cât așteaptă, Dusty e surd. Dacă așteaptă prea mult, ratează apăsarea
următoare.

---

## Misiune: O apăsare, o schimbare

Ines testează geamănul în Mars Yard, un teren cu nisip roșu și stânci. În fața lui Dusty e o
stâncă. Fă butonul să meargă ca întrerupătorul din lecțiile trecute, dar pentru roți:

- La început, Dusty stă pe loc.
- Prima apăsare îl pornește cu `inainte()`.
- Următoarea apăsare îl oprește cu `opreste()`, și tot așa.

Funcțiile pentru roți din primele lecții sunt din nou la sfârșitul programului tău.

Schimbarea vine în momentul în care începe apăsarea. Butonul tremură și când e apăsat, și când
e lăsat liber. Fiecare apăsare trebuie totuși să conteze o singură dată.

**Rezultat așteptat**

Apeși: Dusty merge. Apeși din nou: se oprește în fața stâncii, de fiecare dată.

```found-in
Orice aparat cu butoane adevărate are de-a face cu tremuratul lor.
- keyboard: Și tastatura ta așteaptă câteva milisecunde, altfel ai scrie saluuuut.
- calculator: Un calculator ieftin, cu un buton vechi, scrie uneori 55 când apeși 5.
- mouse: Un mouse uzat dă dublu clic singur, pentru că butonul lui tremură prea mult.
```
