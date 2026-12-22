```message
Omar: Azi e ciudat. Cu o stâncă în față, totul merge bine. Dar pe teren liber Dusty refuză să se miște. Spune că e o stâncă la -478 de centimetri!
Ines: Minus? Deci stânca e... în spatele lui?
```

Încă un bug de pe biroul lui Ines, și ce bug frumos. Programul are dreptate când e greu
și greșește când e ușor. O stâncă în față, nicio problemă. Nimic în față, iar lui Dusty
îi e frică să se miște.

### O distanță sub zero

Întâi gândește logic. Poate un sunet să se întoarcă înainte să îl trimiți? Nu. Deci o
distanță nu poate fi niciodată negativă. Dacă un program afișează un număr care nu poate
exista în lumea reală, știi două lucruri:

- nu senzorul l-a spus, ci programul l-a făcut
- s-a întâmplat undeva între senzor și linia care afișează

E o bucată scurtă de cod. Ai învățat deja tot ce îți trebuie ca să găsești greșeala din
ea.

### Pune numere reale

Când o formulă dă un rezultat fără sens, ia o hârtie și pune numere reale în ea. Fă asta
pentru o stâncă la un metru: ecoul are 5800 de microsecunde, 5800 / 58 = 100. Bun.

Acum fă la fel pentru „nimic în față”. Cât de lung e acel puls? Știi din lecția trecută.
Scrie numărul și urmărește-l, de la o variabilă la alta. La fiecare pune întrebarea pe
care nimeni nu o pune destul de des: **încape numărul ăsta în cutia asta?**

```cpp run
void setup() {
  Serial.begin(9600);
  long mare = 40000;
  int mic = mare;
  Serial.println(mare);
  Serial.println(mic);
}

void loop() {
}
```

### Atunci de ce se oprește?

Dusty se oprește când distanța e mai mică de 30. E -478 mai mic decât 30? Pentru tine nu
are niciun sens. Pentru cip e pur și simplu un număr mai mic, așa că se oprește. Un număr
greșit e mai periculos decât niciun număr, pentru că programul îl crede.

---

## Misiune: Teren liber

Acesta e programul. Dusty ar trebui să meargă când drumul e liber și să se oprească la 30
de centimetri înaintea unei stânci. Găsește numărul care nu încape și repară programul. Un
cuvânt e de ajuns.

**Rezultat așteptat**

Pe teren liber, Dusty merge. În fața unei stânci se oprește în continuare.

```found-in
Numerele imposibile sunt cadouri: îți arată exact unde să te uiți.
- scale: Un cântar de bucătărie care arată -3 grame de făină trebuie adus din nou la zero.
- thermometer: Niciun loc nu e mai rece de -273 de grade, deci o astfel de citire e mereu o greșeală.
```
