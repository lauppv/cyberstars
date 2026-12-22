```message
Ines: Parchez bine geamănul, cu câte un pas la fiecare apăsare. Dar când fac un pas prea mult, nu mă mai pot întoarce! Ar putea o apăsare scurtă să fie un pas înainte și una lungă un pas înapoi?
Omar: Un buton și două dorințe. Se poate așa ceva?
```

Un singur buton, două înțelesuri. Face asta și telefonul tău: o apăsare scurtă stinge ecranul,
una lungă deschide un meniu. Pentru asta, Dusty trebuie să știe **cât timp** a fost ținut
butonul.

### Numără pași mici

Nu poți întreba butonul cât timp a fost apăsat. Dar poți număra. Închide ochii cât timp cineva
ține butonul, spune „unu, doi, trei” în același ritm până îi dă drumul, și numărul îți spune
timpul.

Cipul poate face asta cu pași foarte mici. Cât timp butonul e ținut, așteaptă 10 milisecunde,
adaugă 10 la un număr și se uită din nou:

```cpp
int tinut = 0;
while (digitalRead(BUTON) == LOW) {
  delay(10);
  tinut = tinut + 10;
}
```

Când se termină `while`, butonul e din nou liber, iar `tinut` este timpul în milisecunde. Poate
greși cu câteva, dar pentru un deget e mai mult decât suficient.

Iată aceeași idee folosită la altceva. Apasă butonul, iar lumina rămâne aprinsă atât timp cât
l-ai ținut:

```cpp run button led 20s
#define BUTON 12
#define LED 13

void setup() {
  pinMode(BUTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
}

void loop() {
  int tinut = 0;
  while (digitalRead(BUTON) == LOW) {
    delay(10);
    tinut = tinut + 10;
  }
  if (tinut > 30) {
    digitalWrite(LED, HIGH);
    delay(tinut);
    digitalWrite(LED, LOW);
  }
}
```

De ce `tinut > 30`? Butonul tremură. O săritură a metalului arată ca o apăsare de 10
milisecunde, deci ceva atât de scurt nu e un deget adevărat și îl aruncăm. Cu pași de 10
milisecunde primești debouncing-ul aproape gratis.

### Unde e granița?

Cât de lung înseamnă lung? Nu există un răspuns corect, trebuie să alegi tu unul. De obicei se alege o
jumătate de secundă. Majoritatea oamenilor apasă 100 sau 200 de milisecunde când nu se gândesc
la asta și o secundă sau mai mult când vor o apăsare lungă. 500 e sigur între cele două.

Afli răspunsul doar când butonul e lăsat liber. Până atunci, o apăsare scurtă și una lungă arată
la fel.

---

## Misiune: Două dorințe, un buton

Când butonul e lăsat liber, Dusty face un pas:

- un pas înainte, dacă butonul a fost ținut mai puțin de o jumătate de secundă
- un pas înapoi, dacă a fost ținut mai mult

Un pas înainte înseamnă `inainte()`, o jumătate de secundă de așteptare și `opreste()`. Un pas
înapoi e la fel, dar cu `inapoi()`. Funcțiile pentru roți sunt la sfârșitul programului tău.

Butonul tremură, iar tremuratul nu trebuie să îl miște pe Dusty. În față e o stâncă, deci
fiecare pas înainte pe care nu l-ai cerut îl aduce pe Dusty mai aproape de ea.

**Rezultat așteptat**

Fiecare apăsare dă un pas, în direcția corectă, când dai drumul butonului.

```found-in
Când e loc de un singur buton, începe să conteze cât timp îl apeși.
- phone: O apăsare lungă pe butonul lateral deschide meniul din care închizi telefonul.
- watch: O apăsare scurtă pe un ceas sport marchează o tură, una lungă încheie alergarea.
- bike: O lumină de bicicletă își schimbă modul la o apăsare scurtă și se stinge la una lungă.
```
