```message
Ines: Noaptea pe Marte ține cam douăsprezece ore. Nu e soare, deci nimic nu încarcă bateria. Tot ce face Dusty noaptea trebuie să iasă din ce a strâns ziua.
```

O baterie e ca o sticlă cu apă într-o drumeție lungă. Nu contează cum o bei. Cu înghițituri mari sau
mici, la un moment dat e goală. Așa că înainte să pleci, calculezi.

### Cât de repede se golește?

Fiecare piesă consumă propriul ei curent. El se măsoară în **miliamperi**, pe scurt mA. Astea sunt
numerele lui Dusty:

```text
cipul, treaz                      15 mA
lumina de pe antena               15 mA
giroscopul                         3 mA
senzorul de distanta               2 mA
ambele motoare, putere maxima    800 mA
```

Uită-te la ultimul rând. Un minut de mers costă cât aproape o oră din tot ce face cipul. De asta
Dusty nu merge noaptea.

### Curentul ori timpul

O piesă care consumă puțin tot poate goli bateria, dacă o face mult timp. Contează amândouă la un
loc:

> consum = curent \* timp

Lumina, timp de 10 secunde: 15 \* 10 = 150. Cipul, timp de 10 secunde: tot 150. Doar pentru că e
treaz!

```cpp run
void setup() {
  Serial.begin(9600);

  long cip = 15L * 60;
  long motoare = 800L * 2;

  Serial.print("Treaz un minut: ");
  Serial.println(cip);
  Serial.print("Doua secunde de mers: ");
  Serial.println(motoare);
}

void loop() {
}
```

Pe baterii o să vezi și **mAh**, adică miliamperi-oră. E același lucru, cu ore în loc de secunde. Un
telefon are cam 4.000.

### Întoarce calculul

Acum, întrebarea pe care chiar o pun inginerii. Știu ce e în baterie și știu cât timp trebuie să
țină. Cât am voie să consum?

Scade ce nu poți evita. Ce rămâne poți cheltui.

---

## Misiune: O lampă pentru noapte

Ines vrea să-l găsească pe Dusty pe întuneric. Programul tău are deja funcția `mergi()` din Partea 3.

1. Mai întâi Dusty merge la adăpostul lui de lângă stânca cea mare: **o secundă** cu putere maximă,
   `mergi(255, 255)`, apoi se oprește.
2. Apoi lampa lui de pe pinul 13 clipește **o dată pe secundă**, de 19 ori. Cu cât e mai lungă
   fiecare sclipire, cu atât o vede Ines mai bine. Dar ea vrea și ca **jumătate** din baterie să
   rămână pentru dimineață.

- În testul acesta noaptea ține **20 de secunde**, cu tot cu drumul, iar bateria are **2.400**
  (curent \* timp, în secunde).
- Cipul stă treaz tot timpul. Nimic altceva nu e pornit.

Cât de lungă poate fi fiecare sclipire? Calculează și nu uita de drum. Sub 150 de milisecunde e prea
scurt, Ines nu o vede.

**Rezultat așteptat**

Dusty parchează lângă stâncă. Lampa clipește cât de lung poate, iar la final jumătate din baterie e
tot acolo. Dacă uiți drumul în calcul, nu mai rămâne destul pentru dimineață.

```found-in
Oricine construiește ceva cu baterie face calculul ăsta.
- satellite: Un satelit zboară prin umbra Pământului și trebuie să trăiască din baterie.
- watch: Un ceas cu o baterie mică merge ani întregi, pentru că nu consumă aproape nimic.
- car: O mașină cu farurile aprinse toată noaptea s-ar putea să nu mai pornească dimineața.
```
