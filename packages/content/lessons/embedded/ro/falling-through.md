```message
Omar: Traseul meu are trei pași: înainte, întoarcere la dreapta, înainte. Dusty face întoarcerea, apoi merge. Unde e primul meu pas? Sunt sigur că l-am scris!
```

L-ai scris, e în program. Și ciudat e că Dusty chiar execută rândul acela. Pune în el un
`Serial.println` și vei vedea că rulează. Merge înainte. Timp de câteva milionimi de
secundă.

### Toboganul

Un `switch` seamănă puțin cu un tobogan înalt dintr-un loc de joacă, cu câte o ușă la
fiecare etaj. Starea îți spune pe ce ușă urci. Dar apoi aluneci în jos, pe lângă toate
celelalte uși, până la capăt. Asta dacă nu te oprește cineva.

Uită-te la programul acesta mic. Etajul e 1 și nu se schimbă niciodată:

```cpp run
void spune(int etaj) {
  switch (etaj) {
    case 1:
      Serial.println("etajul intai");
    case 2:
      Serial.println("etajul al doilea");
      break;
    case 3:
      Serial.println("etajul al treilea");
      break;
  }
}

void setup() {
  Serial.begin(9600);
  spune(1);
}

void loop() {
}
```

Am cerut doar etajul întâi și am primit două rânduri. După `case 1`, cipul trece pur și
simplu la rândul următor, iar rândul următor e în `case 2`. Cuvântul `case` e doar o plăcuță
pe ușă. Nu oprește pe nimeni.

Ce oprește e cuvântul pe care l-ai învățat acum două lecții.

### De ce e făcut așa?

Uneori e util. Dacă două stări trebuie să facă același lucru, le poți scrie una sub alta,
fără nimic între ele:

```cpp
case ASTEAPTA:
case AJUNS:
  mergi(0, 0);
  break;
```

Dar de cele mai multe ori e o greșeală, și una care se ascunde bine. Programul se
compilează. Nu apare nicio eroare. Primul pas rulează și e anulat de al doilea înainte ca
roțile să apuce să-l simtă. **Cine vorbește ultimul câștigă.**

---

## Misiune: Toți cei trei pași

Iată traseul lui Omar: înainte două secunde, un sfert de tură la dreapta, înainte două
secunde și oprire. Dusty sare peste primul pas. Adaugă ce lipsește.

**Rezultat așteptat**

Dusty merge în formă de L: cam un metru înainte, apoi un metru la dreapta.

```found-in
Un singur cuvânt lipsă poate sări un pas întreg, și doar un test îl scoate la iveală.
- phone: În 1990, un break greșit într-un switch a blocat milioane de apeluri telefonice în America.
- washing-machine: Dacă o mașină ar sări peste „golește apa”, ai deschide ușa și ai găsi un lac.
```
