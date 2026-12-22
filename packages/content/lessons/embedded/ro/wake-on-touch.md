```message
Ines: Noaptea mă duc uneori să văd dacă Dusty e bine. Îi apăs butonul, iar el ar trebui să spună ceva și să facă un pas scurt, ca să știu că nu i-au înghețat roțile. Dar nu trebuie să se trezească în fiecare secundă doar pentru mine.
```

Să te trezești în fiecare secundă ca să te uiți la un buton e ca și cum te-ai ridica din pat în
fiecare minut ca să vezi dacă e cineva la ușă. Există o cale mai bună. Pune o sonerie la ușă și
rămâi în pat.

Soneria o știi deja. E întreruperea. Un pin se schimbă, și cipul sare în funcția ta, orice ar face.
Iar „orice” include și somnul.

### Ce îl poate trezi din somnul adânc?

În somnul adânc, cea mai mare parte a cipului e oprită și nu poate suna. Pot doar câteva:

- watchdog-ul
- pinii 2 și 3 cu `attachInterrupt`
- orice pin cu întrerupere la schimbarea pinului (pin-change)

Butonul e pe pinul 12, deci trebuie să fie a treia. Ai mai configurat una. Îți trebuie trei lucruri:
grupul, pinul și funcția.

```cpp
PCICR |= (1 << PCIE0);       // grupul: pinii 8-13
PCMSK0 |= (1 << PCINT4);     // din el: pinul 12

ISR(PCINT0_vect) {
}
```

Funcția poate rămâne goală. Trebuie doar să trezească cipul. Restul se întâmplă după `sleep_mode()`,
de unde programul tău merge mai departe.

### Apăsat sau eliberat?

O schimbare de pin e **orice** schimbare. Ines apasă, cipul se trezește. Ines dă drumul, se trezește
din nou. Și nici nu știe care pin a fost, dacă urmărești mai mulți.

Deci când Dusty se trezește, întâi trebuie să întrebe: butonul chiar e apăsat? Dacă nu, se întoarce
pe partea cealaltă și se culcă la loc. Și tu faci la fel când visezi că sună ceasul.

```cpp run button 30s
volatile int schimbari = 0;

ISR(PCINT0_vect) {
  schimbari++;
}

void setup() {
  pinMode(12, INPUT_PULLUP);
  Serial.begin(9600);
  PCICR |= (1 << PCIE0);
  PCMSK0 |= (1 << PCINT4);
}

void loop() {
  Serial.print("schimbari: ");
  Serial.println(schimbari);
  delay(1000);
}
```

Apasă butonul o dată, scurt, și uită-te la număr. E 2, sau chiar mai mult. Îți amintești de ce poate
fi mai mult?

---

## Misiune: Soneria de la ușă

Programul tău are deja funcția `mergi()` din Partea 3. Dusty doarme în somn adânc. Când cineva apasă
butonul:

1. Așteaptă mai întâi **20 de milisecunde**. Butonul tremură, și vrei să-l citești după ce s-a
   liniștit.
2. Dacă e apăsat cu adevărat, trimite `Sunt bine`, aprinde lampa de pe pinul 13 și fă un pas scurt:
   `mergi(150, 150)` timp de o jumătate de secundă.
3. Oprește roțile, stinge lampa și dormi din nou.

O apăsare, un pas. La câțiva pași în față e o stâncă. După **20 de secunde**, trebuie să rămână cel
puțin **30 de procente** din baterie.

**Rezultat așteptat**

Un rover stins. Apeși, îți răspunde și face un pas, apoi e iar întuneric. Un Dusty care răspunde și
când dai drumul butonului face doi pași la fiecare apăsare, și în curând dă de stâncă.

```found-in
Dormi până are cineva nevoie de tine: așa ține o baterie ani întregi.
- car: Cheia unei mașini doarme până îi apeși butonul.
- tv: O telecomandă nu face absolut nimic până nu o atingi.
- bell: O sonerie fără fir se trezește când o apasă cineva.
```
