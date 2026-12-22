```message
Omar: Ți-am copiat programul de mână, pentru că voiam să învăț ceva. Dusty merge drept înainte. Apoi dă de o denivelare mititică și începe să se învârtă ca un dansator.
```

Un regulator se uită la eroarea lui și face ceva împotriva ei. Dar dacă face exact pe dos?

Știi asta de la dușul dintr-o casă veche. Apa e prea rece, deci învârți robinetul. Dacă îl învârți
în direcția bună, se încălzește repede. Dacă încurci cele două robinete, se răcește. Așa că
învârți și mai mult, și se răcește și mai tare. Ai făcut totul bine, doar că pe dos.

### Nu e doar puțin mai rău

Ai putea crede că un program cu greșeala asta virează prost. Dar e mai mult decât prost. Fiecare
corecție mărește eroarea. Eroarea mai mare face corecția următoare și mai mare. Fiecare tură e mai
rea decât cea dinainte.

```cpp run
float loc = 99;

void setup() {
  Serial.begin(9600);
}

void loop() {
  float eroare = 100 - loc;
  loc = loc - eroare * 0.3;
  Serial.println(loc);
  delay(500);
}
```

Pornește cu numai 1 sub 100. Și fuge de acolo, tot mai repede. Schimbă minusul din fața lui
`eroare * 0.3` în plus, și se întoarce acasă.

Partea urâtă e începutul. Dacă `loc` e exact 100, nu se întâmplă nimic. Eroarea e 0, iar 0 e la fel
în ambele direcții. Pe o podea plată, programul lui Omar merge perfect. E nevoie de un mic brânci
ca să vezi greșeala.

Deci când ceva o ia razna în felul ăsta, nu te uita la mărimea numerelor. Uită-te la semne.

---

## Misiune: Întoarce-l cum trebuie

Programul acesta ar trebui să țină direcția 0 cu puterea 100. Află de ce mărește fiecare eroare
mică și repară-l. Nu lipsește nimic. Doar că ceva e pe dos.

**Rezultat așteptat**

Dusty trece de denivelare și privește drept înainte.

```found-in
Aceeași greșeală se face și la mașini adevărate, și de fiecare dată e palpitant.
- car: Când cineva încurcă firele unui motor de direcție, stânga devine dreapta.
- speaker: Un microfon aflat lângă propriul difuzor face un sunet tot mai tare, până când urlă.
```
