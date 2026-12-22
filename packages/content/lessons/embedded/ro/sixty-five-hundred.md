```message
Omar: Dusty se rotește la dreapta cu 46 de grade pe secundă. Iar la stânga cu 6.507. E măcar posibil așa ceva?
Ines: Ar fi optsprezece ture complete într-o secundă. Aș fi găsit roțile în altă țară.
```

La dreapta, totul e bine. La stânga, e o prostie. Când doar o parte a unui lucru e greșită,
întreabă-te prin ce diferă partea aceea. Pentru un giroscop, dreapta e peste zero. Iar
stânga e **sub** zero.

### Cum scrie un cip „minus”?

Un byte are doar 0 și 1. Nu există în el niciun semn minus. Așa că oamenii care au construit
calculatoarele s-au înțeles asupra unui truc. Cu 16 biți poți număra de la 0 la 65.535. Au
spus: hai să folosim jumătatea de sus pentru numerele negative. Cel mai mare, 65.535, să
însemne -1. Cel de sub el înseamnă -2 și tot așa.

E ca un contor vechi de kilometri dintr-o mașină. Dacă l-ai putea da înapoi de la 00000, ar
arăta 99999. Un pas înainte de zero.

```cpp run
void setup() {
  Serial.begin(9600);
  uint16_t biti = 65535;
  int16_t cuMinus = biti;
  Serial.println(biti);
  Serial.println(cuMinus);

  biti = 65073;
  cuMinus = biti;
  Serial.println(biti);
  Serial.println(cuMinus);
}

void loop() {
}
```

Ambele variabile țin exact aceiași 16 biți. Nimic nu e convertit, nimic nu se pierde. Doar
**tipul** spune cum să-i citești. Unul zice „toate acestea sunt numere mari”. Celălalt zice
„jumătatea de sus e sub zero”.

### Micul u

În numele tipurilor, `u` de la început vine de la „unsigned”, adică fără semn. `uint16_t` nu
are minus. `int16_t` are.

Giroscopul a trimis biții corecți. A spus -46,3 cât de bine a putut. Cineva de la noi i-a
citit cu ochelarii greșiți.

---

## Misiune: Stânga e sub zero

Iată programul. Dusty se rotește la dreapta două secunde, apoi la stânga. Ar trebui să
trimită viteza de rotire corectă în ambele cazuri. O singură literă în plus ajunge ca să-l
strice. Repară-l.

**Rezultat așteptat**

Cam 46 la dreapta și cam -46 la stânga.

```found-in
Aceiași biți pot însemna lucruri diferite, iar tipul hotărăște.
- thermometer: Un termometru cu bugul acesta sare la 6.553 de grade când începe să înghețe.
- plane: Altitudinea unui avion poate fi sub zero, pe un aeroport de lângă Marea Moartă.
```
