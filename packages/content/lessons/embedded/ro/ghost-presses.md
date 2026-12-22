```message
Omar: Cine apasă butonul? Lumina lui Dusty se aprinde și se stinge ca nebuna, iar roțile lui sar singure înainte. La jumătate de metru în față e o stâncă și îți promit că pe Marte nu e nimeni.
Ines: Azi-dimineață am scris o versiune nouă a programului cu butonul. Mă grăbeam. Poate am stricat ceva?
```

Un rover care pornește singur e înfricoșător, și puțin interesant. Butonul e bun. Firul e bun.
Atunci de ce simte Dusty apăsări care nu au existat niciodată?

### Un pin care atârnă în aer

În lecția trecută ai întâlnit un pin care nu e legat la nimic. Hai să îl privim mai de aproape,
pentru că asta e una dintre cele mai des întâlnite probleme din electronică.

Un fir fără nimic la capăt e ca o antenă mică. Prinde puțin curent de la tot ce e în jur: de la
motoare, de la firele de lângă el, chiar și de la mâna ta. Așa că pinul citește HIGH, apoi LOW,
apoi iar HIGH, fără nicio regulă. Spunem că pinul **plutește** (în engleză, floating).

Iată un program care citește de zece ori pe secundă un pin care plutește. La pinul 11 nu e
legat nimic și nimic nu se schimbă acolo. Rulează-l de câteva ori:

```cpp run
void setup() {
  pinMode(11, INPUT);
  Serial.begin(9600);
}

void loop() {
  Serial.print(digitalRead(11));
  Serial.print(" ");
  delay(100);
}
```

Zerouri și unuri, la întâmplare. Dacă un program crede numerele astea, vede fantome.

Acum schimbă modul în `INPUT_PULLUP` și rulează din nou. Doar unuri. Legătura slabă la 5 volți
e de ajuns ca pinul să stea liniștit.

### Cum găsești un bug ca acesta

Un bug care apare și dispare pare greu, dar îți dă un indiciu bun: programul e probabil în
regulă, iar ce **citește** el nu e. Așa că afișează ce citești, înainte de orice `if`. Dacă
numărul brut e deja greșit, nu mai căuta în restul programului. Problema e acolo de unde vine
numărul.

Pe placa lui Dusty poți vedea asta chiar și fără să afișezi ceva. Uită-te la cuvântul de lângă
pinul 12 cât timp rulează programul.

---

## Misiune: Fără fantome

Acesta e programul lui Ines. Dusty ar trebui să meargă, cu lumina aprinsă, doar cât timp
butonul e ținut apăsat, ca în lecția trecută. Află de ce merge singur și repară-l înainte să
lovească stânca. O singură linie e de ajuns.

**Rezultat așteptat**

Nu apasă nimeni, iar Dusty stă pe loc cu lumina stinsă. Apeși, iar el merge până îi dai drumul.

```found-in
Un fir care se termină în aer poate încurca orice aparat.
- door: O sonerie cu un fir rupt poate suna singură în miezul nopții.
- factory: Mașinile dintr-o fabrică folosesc pull-up la butonul roșu de oprire, ca să fie sigure de el.
```
