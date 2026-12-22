Departe, pe Marte, tocmai a aterizat un rover mic. Îl cheamă Dusty. Are șase roți, câțiva
senzori, o baterie și un creier cât o unghie. Acum nu face absolut nimic, pentru că nimeni
nu i-a spus ce să facă.

```message
Ines: Bună! Eu sunt Ines, eu am construit partea electronică a lui Dusty.
Omar: Iar eu sunt Omar. Eu plănuiesc pe unde merge Dusty. Uită-te pe hartă: Dusty a coborât în locul greșit. Stația noastră e de cealaltă parte a unui câmp cu stânci.
Ines: Dusty nu poate ajunge acolo singur. Cineva trebuie să scrie programul care îl conduce. Acel cineva ești tu.
```

### Misiunea acestui curs

Până la ultima lecție, Dusty merge singur tot drumul până la stație. Traversează câmpul,
ocolește stâncile, urmează drumul și se oprește în fața ușii. Nimeni nu îl conduce de la
bază: fiecare mișcare vine din programul tău.

Ca să ajungi acolo, îl înveți pe Dusty câte un lucru pe rând:

1. **Semne de viață**: spune bazei că trăiește, cu lampa și cu mesaje.
2. **Butoane și întrerupătoare**: simte o atingere pe bara de protecție.
3. **Roți**: merge înainte și înapoi, mai încet și mai repede.
4. **Vede stâncile**: măsoară cât de departe e următoarea stâncă.
5. **Lumină, căldură, baterie**: citește lumea din jurul lui.
6. **Două lucruri deodată**: merge și privește în același timp.
7. **Niciun semnal ratat**: numără fiecare rotire a roților.
8. **De vorbă cu baza**: trimite rapoarte și primește ordine.
9. **Pe drumul cel bun**: își păstrează direcția și urmează un drum.
10. **O noapte întreagă**: economisește bateria până se întoarce soarele.
11. **Drumul cel lung**: tot traseul, de la locul aterizării până la ușă.

Dar mai întâi, baza nici nu știe dacă Dusty a supraviețuit aterizării. Asta e prima ta treabă.

Ar trebui să știi deja puțin C: variabile, `if`, bucle și funcții. Dacă aceste cuvinte sunt
noi, fă mai întâi cursul de C, apoi întoarce-te. Dusty te așteaptă.

### Un calculator foarte mic

Creierul lui Dusty este un **microcontroler**: un calculator întreg într-un singur cip mic. Nu
are ecran, nu are tastatură și nu are Windows sau Linux pe el. Are doar programul tău, care
pornește singur când cipul primește curent.

Atunci cum face ceva un program fără ecran? Uită-te la marginile cipului. Are piciorușe de
metal, numite **pini**, și de la fiecare pin poate pleca un fir spre altceva: o lumină, un
motor, un senzor. Programul tău poate pune curent pe un pin sau îl poate lua de acolo.
Așa mișcă un cod lucruri din lumea reală.

```chip

```

Cipul lui Dusty stă pe o placă numită Arduino Uno, pe care o poți cumpăra din magazin.
Același cod ar merge și pe ea. În vârful antenei lui Dusty e o lampă mică, legată la pinul 13:

```wiring
13 -> +
```

O lumină de felul ăsta se numește **LED**. Consumă foarte puțin curent și ține ani de zile.

### Cum îi spui unui pin ce să facă

Iată un program întreg pentru lumină. Rulează-l și uită-te la placa de sub el:

```cpp run led
void setup() {
  pinMode(13, OUTPUT);
  digitalWrite(13, LOW);
}

void loop() {
}
```

Nu se întâmplă nimic? Corect, programul acesta ține lumina stinsă. Hai să îl citim:

- `setup()` este prima funcție pe care o rulează cipul, o singură dată, când primește curent.
  Nu o apelezi tu.
- `pinMode(13, OUTPUT)` spune că programul tău va **trimite** pe pinul 13. Un pin poate și să
  asculte, așa că trebuie să spui ce vrei de la el.
- `digitalWrite(13, LOW)` ia curentul de pe pin. Celălalt cuvânt este `HIGH`, care pune
  5 volți pe el.
- `loop()` este goală deocamdată. O să ai nevoie de ea în lecția următoare, dar trebuie să fie
  acolo.

### Dă-i pinului un nume

Un program plin de 13 e greu de citit. Așa că îi dăm numărului un nume, sus, o singură dată:

```cpp
#define LED 13
```

De aici încolo scrii `LED` și toată lumea vede despre ce e vorba în linia aceea. În misiuni,
partea asta e deja scrisă pentru tine.

### Roțile lui Dusty

Și motoarele sunt legate la pini, câte doi pini pentru fiecare parte a roverului:

- pinii 4 și 7 spun în ce sens se învârt roțile din stânga și cele din dreapta: `HIGH` înseamnă
  înainte, `LOW` înseamnă înapoi
- pinii 5 și 6 pornesc (`HIGH`) sau opresc (`LOW`) motorul din stânga și pe cel din dreapta

Deci mersul nu e nimic nou. Sunt `pinMode` și `digitalWrite`, ca la lampă, doar că pe patru
pini. Ar fi plictisitor să scrii acele opt linii de fiecare dată, așa că în misiuni le ai
gata scrise, la sfârșitul programului, în patru funcții:

- `roti(directie, putere)` face cele patru `pinMode` și cele patru `digitalWrite`. Celelalte
  trei o apelează pe ea, așa că tu nu trebuie să o faci.
- `inainte()` pornește roțile din ambele părți înainte.
- `inapoi()` pornește roțile din ambele părți înapoi.
- `opreste()` oprește ambele motoare.

Roțile fac în continuare ce a spus ultimul apel, până apelezi altă funcție. În Partea 3 o să
îl faci pe Dusty să meargă mai încet, mai repede și să ia curbe.

---

## Misiune: Un semn de viață

Omar așteaptă. Pentru el, Dusty e un punct minuscul pe o poză, printre mii de stânci roșii.
Cu o lumină, e singurul punct care strălucește, așa că Omar îl poate urmări.

`setup()` apelează deja `inainte()`, deci Dusty pleacă de la locul aterizării. Aprinde-i
lampa și las-o aprinsă. Scrie liniile tale deasupra lui `inainte()`, ca lampa să fie aprinsă
înainte ca Dusty să se miște.

Apasă Rulează ca să îți încerci programul. Când Dusty face ce vrei tu, apasă Rulează testele.

**Rezultat așteptat**

LED-ul se aprinde imediat ce Dusty primește curent și rămâne aprins cât timp Dusty merge.

```found-in
Aproape orice aparat are o luminiță care spune că primește curent.
- tv: Luminița roșie de la televizor arată că e în priză și așteaptă.
- coffee: Un aparat de cafea aprinde o lumină când apa e fierbinte.
- keyboard: Lumina Caps Lock de pe tastatură e un LED la un pin al unui cip mic.
```
