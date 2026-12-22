```message
Omar: Pe Pământ e în regulă să încerci de cinci ori. Pe Marte, fiecare încercare consumă baterie. Nu putem calcula timpul înainte să mergem?
```

Putem. Ai nevoie de o singură măsurătoare, iar numerele fac restul.

### Un singur număr de măsurat

Când ambele părți au puterea 100, una înainte și una înapoi, Ines a măsurat că Dusty se întoarce **46
de grade într-o secundă**. Deci:

- 1 secundă dă 46 de grade
- 2 secunde dau 92 de grade
- o jumătate de secundă dă 23 de grade

Unghiul crește odată cu timpul, mereu la fel. Dacă știi unghiul pe care îl vrei, îl împarți la 46 și
ai secundele. Pentru o optime de tură, adică 45 de grade:

45 / 46 = 0,98 secunde, deci `delay(980)`.

```cpp run motors
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);

  digitalWrite(DIR_STANGA, LOW);      // o optime de tura spre stanga
  digitalWrite(DIR_DREAPTA, HIGH);
  analogWrite(VITEZA_STANGA, 100);
  analogWrite(VITEZA_DREAPTA, 100);
  delay(980);
  analogWrite(VITEZA_STANGA, 0);
  analogWrite(VITEZA_DREAPTA, 0);
}

void loop() {
}
```

Regula merge doar pentru puterea 100. Pentru altă putere ai nevoie de alt număr și trebuie să măsori
din nou.

### La mers e la fel

La putere maximă, Dusty merge **0,9 metri într-o secundă**. Și la alte puteri? Jumătate din putere dă
jumătate din viteză. Deci cu puterea 100 merge 0,9 \* 100 / 255, adică aproximativ 0,35 metri într-o
secundă. Atunci cât îi ia un metru? 1 / 0,35 e puțin sub trei secunde.

### Un lucru după altul

Când legi două mișcări, pune între ele o oprire scurtă, de două sau trei zecimi de secundă. Dusty nu se
oprește imediat din întors. Dacă pornește la drum cât încă se mai întoarce puțin, pleacă într-o
direcție greșită. Cu cât merge mai departe, cu atât crește greșeala.

---

## Misiune: Întoarce-te, apoi mergi

Întoarce-l pe Dusty exact **90 de grade spre dreapta**, pe loc. Apoi mergi **un metru** în direcția
nouă și oprește-te. Alege singur puterile și calculează timpii pe hârtie.

**Rezultat așteptat**

Dusty se uită spre dreapta și stă la un metru în dreapta locului de unde a pornit.

```found-in
Dacă știi viteza și timpul, afli drumul. Marinarii făceau asta cu mult înainte de GPS.
- ship: Căpitanii își calculau poziția din viteză, timp și busolă.
- printer: O imprimantă 3D numără pașii mici ai motoarelor, ca să știe unde îi e capul.
- plane: Dacă pierde GPS-ul, un avion încă poate calcula așa cam unde se află.
```
