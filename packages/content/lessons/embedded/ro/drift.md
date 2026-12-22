```message
Ines: L-am lăsat pe Dusty singur un minut și m-am dus să-mi iau o cafea. Nu s-a mișcat. Când m-am întors, mi-a spus că s-a rotit aproape o tură întreagă.
```

Nimeni nu e perfect, nici măcar un giroscop. Acesta stă complet nemișcat și spune: „Mă rotesc cu 5
grade pe secundă.” Mereu spune puțin prea mult. Iar tu aduni, iar și iar. După un minut, asta face
300 de grade.

Eroarea asta mică, care nu dispare niciodată, se numește **derivă** (în engleză, drift). O are
orice giroscop, inclusiv cel din telefonul tău.

### Un cântar vechi

În bucătărie e un cântar vechi. Nu e nimic pe el, și arată 20 de grame. Îl arunci? Nu. Acum îl
cunoști: orice ai pune pe el, scazi 20.

Cu giroscopul faci exact la fel. Ai nevoie de un moment în care **știi** răspunsul corect. Și
există unul: la început, înainte ca Dusty să se miște. Atunci viteza corectă de rotire e 0. Orice
spune giroscopul în momentul acela e eroarea.

O singură citire nu ajunge, pentru că și ea are zgomot. Ia multe și calculează media. Ai mai făcut
asta cu termometrul.

```cpp run
int eroare = 0;

int cantar(int grame) {
  return grame + 20 + random(-3, 4);
}

void setup() {
  Serial.begin(9600);

  long suma = 0;
  for (int i = 0; i < 100; i++) {
    suma = suma + cantar(0);
  }
  eroare = suma / 100;
  Serial.print("Eroare: ");
  Serial.println(eroare);

  Serial.println(cantar(500));
  Serial.println(cantar(500) - eroare);
}

void loop() {
}
```

Mai întâi nu cântărește nimic, de o sută de ori. Apoi cântărește zahăr, o dată fără corecție și o
dată cu ea.

### Nu scrie numărul în program

Ai putea să te uiți o dată la eroare și să scrii 5.0 în program. Nu face asta. Deriva se schimbă
odată cu temperatura, și fiecare giroscop o are pe a lui. Lasă-l pe Dusty să o măsoare din nou de
fiecare dată când pornește. Durează o secundă, și în secunda aia Dusty trebuie să stea nemișcat.

De asta și unele drone îți spun să nu le atingi după ce le pornești.

---

## Misiune: Așteaptă, apoi rotește-te

Dusty stă pe loc **8 secunde**. Apoi se rotește **90 de grade** spre dreapta și poate greși cu cel
mult 4 grade. Giroscopul acesta are derivă, și nu mereu în același fel.

**Rezultat așteptat**

Așteptarea nu contează. Dusty privește spre dreapta, orice i-ar spune giroscopul.

```found-in
Mai întâi măsoară nimicul, apoi scade ce ți-a ieșit.
- scale: Butonul „tara” de pe un cântar măsoară bolul gol și îl scade.
- drone: O dronă își măsoară deriva la sol, înainte să decoleze.
- phone: Un telefon își măsoară din nou deriva de fiecare dată când stă nemișcat pe masă.
```
