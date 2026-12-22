```message
Omar: Dusty vorbește și tot vorbește. Când pot să spun și eu ceva?
```

Acum. Portul serial merge în ambele sensuri. Cipul trimite pe pinul 1 și ascultă pe pinul 0.
Tot ce trimite baza ajunge acolo, literă cu literă.

Și unde se duce o literă dacă programul tău are treabă? Nu se pierde. Cipul o pune într-o
cutie mică, ca pe o scrisoare într-o cutie poștală. În cutie încap 64 de litere. Programul
tău o deschide când are timp.

### E ceva în cutie?

Ai nevoie de două funcții:

- `Serial.available()` îți spune câte litere așteaptă. 0 înseamnă că e goală cutia.
- `Serial.read()` scoate cea mai veche literă și ți-o dă.

Întreabă mereu întâi. Dacă citești dintr-o cutie goală, primești -1, iar asta nu e o literă.

```cpp run led 30s
#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
  Serial.println("Trimite-mi o litera");
}

void loop() {
  if (Serial.available() > 0) {
    char litera = Serial.read();
    Serial.print("Am primit: ");
    Serial.println(litera);
    digitalWrite(LED, !digitalRead(LED));
  }
}
```

Apasă Rulează, scrie o literă în câmpul de sub monitor și trimite-o. Acum trimite un cuvânt
întreg. Literele ies una câte una.

Ai văzut un rând gol după litera ta? Când trimiți ceva, monitorul adaugă la sfârșit un semn
invizibil. Se numește **linie nouă** (newline), iar în C se scrie `'\n'`. Programul tău îl
primește ca pe orice altă literă. La ordinele de o literă îl poți ignora.

### Literele în C

O singură literă stă între apostrofuri: `'F'`. Ghilimelele duble sunt pentru texte. `'F'` și
`"F"` arată aproape la fel, dar pentru compilator sunt lucruri complet diferite.

În interiorul cipului, o literă e doar un număr. `'F'` e 70. Iar `'f'` e 102, deci o literă
mică nu e același lucru cu una mare.

Ca să alegi între multe litere, `switch` e perfect. Îl știi deja și știi ce nu trebuie să
lipsească la sfârșitul fiecărui `case`.

---

## Misiune: F, B, S

Dusty ascultă de ordine de o literă, din engleză:

- `F` (forward): mergi înainte cu puterea 100
- `B` (back): mergi înapoi cu puterea 100
- `S` (stop): oprește-te

Continuă cu ultimul ordin până vine altul nou. Ignoră orice altceva, inclusiv linia nouă.

**Rezultat așteptat**

Dusty se mișcă așa cum îi spune Omar. Când el trimite un `X`, nu se schimbă nimic.

```found-in
Ordinele foarte scurte se folosesc și azi între mașini, pentru că sunt rapide și simple.
- printer: O imprimantă primește ordine sub formă de coduri scurte: mută-te acolo, tipărește asta, rândul următor.
- satellite: Ordinele către un satelit sunt scurte, pentru că fiecare bit costă energie.
- projector: Proiectoarele din școli pornesc când primesc un text scurt printr-un fir.
```
