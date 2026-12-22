```message
Ines: Azi-noapte a fost o furtună pe Soare. Un bit s-a schimbat pe drum și „DRIVE 20” a devenit „DRIVE 60”. Dusty l-a verificat. E un cuvânt cunoscut, iar 60 e un număr bun. Așa că a mers cu 40 de centimetri mai mult decât voiam. Direct într-o stâncă.
```

Verificările tale găsesc prostiile. Dar un mesaj stricat nu trebuie neapărat să arate ca o
prostie. Poate arăta perfect și tot să fie greșit. Dusty n-are cum să vadă asta. Sau are?

### Numără bilele

Îi dai unui prieten o pungă cu bile pentru vărul tău. Scrii pe pungă „42 de bile”. Vărul tău
le numără. 42? Nu s-a pierdut nimic. 41? S-a întâmplat ceva pe drum. Vărul tău nu știe
**ce** s-a întâmplat. Dar e de ajuns ca să spună: te rog, mai trimite o dată.

Cu mesajele facem la fel. În interiorul cipului, fiecare literă e un număr: `A` e 65, `B` e
66 și așa mai departe. Aduni toate literele și scrii suma la sfârșitul mesajului, după o
steluță:

```text
GO*150        71 (G) + 79 (O) = 150
```

Dusty adună literele care au ajuns și compară rezultatul cu numărul de după steluță. Acest
număr în plus se numește **sumă de control** (checksum).

```cpp run
void setup() {
  Serial.begin(9600);

  char text[] = "GO";
  uint8_t suma = 0;
  for (int i = 0; text[i] != '\0'; i++) {
    Serial.println((int)text[i]);
    suma = suma + text[i];
  }
  Serial.print("Suma: ");
  Serial.println(suma);
}

void loop() {
}
```

Schimbă textul și uită-te ce se întâmplă cu suma. O literă schimbată și suma e alta.

### Un byte ajunge

Suma stă într-un singur byte, un `uint8_t`. La un mesaj lung dă pe dinafară și începe din
nou de la 0. De data asta e în regulă! Baza calculează la fel, deci ambele obțin același
rezultat. Suma trebuie să fie **egală**, nu trebuie să fie mare.

Găsește asta orice greșeală? Nu. Dacă o literă crește cu unu și alta scade cu unu, suma
rămâne aceeași. Pentru asta există sume de control mai isteațe. Dar aceasta găsește orice
mesaj în care s-a stricat o singură literă.

### Taie la steluță

Ca să compari, trebuie să împarți rândul la steluță. `strchr(linie, '*')` o găsește și îți
dă locul ei. Dacă nu există nicio steluță, îți dă `NULL`, care înseamnă „nimic”. Atunci și
mesajul e stricat.

Când pui un `'\0'` în locul steluței, textul se termină acolo. Iar cifrele încep cu un loc
după ea.

---

## Misiune: Doar mesaje întregi

Acum baza își trimite ordinele cu o sumă de control, ca `DRIVE 20*252`. Suma de control e
suma tuturor literelor de **dinaintea** steluței, într-un singur byte.

- Dacă suma de control e bună, răspunde `OK`, apoi mergi atâția centimetri.
- Dacă e greșită sau lipsește, răspunde `DAMAGED` („stricat”), iar Dusty nu se mișcă.

Baza trimite doar ordine `DRIVE`. `mergiCentimetri` e deja în programul tău: numără
pulsurile roții, cum ai făcut în lecțiile despre întreruperi, deci `mergiCentimetri(20)`
merge exact 20 de centimetri înainte și se oprește.

**Rezultat așteptat**

Mesajele întregi sunt îndeplinite. Cele stricate sunt observate, chiar și când arată bine,
iar Dusty rămâne departe de stânca din fața lui.

```found-in
În multe lucruri din jurul tău se ascunde un număr de verificare.
- printer: Ultima cifră de sub un cod de bare e acolo ca să le verifice pe toate celelalte.
- phone: Și un card bancar are o cifră de control. O cifră greșită și magazinul spune nu.
- router: Fiecare pachet de pe internet poartă un număr care arată dacă s-a stricat.
```
