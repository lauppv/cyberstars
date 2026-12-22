```message
Omar: L-am auzit! Toți cei de aici aplaudă. Acum am nevoie de numere: bateria, temperatura de afară și câte roți merg. Totul pe un singur rând, te rog, am de completat un tabel lung.
Ines: Roțile le pot număra doar cât timp se învârt. Lasă-l pe Dusty să meargă întâi puțin înainte și înapoi, apoi să raporteze.
```

Până acum ai trimis cuvinte care nu se schimbă niciodată. Dar un raport e un amestec: câteva
cuvinte care rămân la fel și câteva numere care vin din program. Cum le pui pe un singur rând?

### print și println

Poți trimite în două feluri, care arată aproape la fel:

- `Serial.print(x)` trimite `x` și rămâne pe același rând
- `Serial.println(x)` trimite `x` și apoi trece pe un rând nou

Deci construiești un rând din bucăți. Trimiți fiecare bucată cu `print`, iar pe ultima cu
`println`:

```cpp run
int stanci = 3;
int poze = 12;

void setup() {
  Serial.begin(9600);
  Serial.print("Stanci: ");
  Serial.print(stanci);
  Serial.print(", poze: ");
  Serial.println(poze);
}

void loop() {
}
```

Baza citește `Stanci: 3, poze: 12`. De partea cealaltă, nimeni nu vede că rândul a venit în
patru bucăți.

Uită-te la diferența dintre primele două linii cu `print`. `"Stanci: "` are ghilimele, deci e
text și se trimite exact așa cum e. `stanci` nu are ghilimele, deci e variabila și se trimite
**valoarea** ei. Dacă scrii `Serial.print("stanci")`, baza primește cuvântul stanci, iar Omar
te întreabă cât face un „stanci”.

### Atenție la spații

Cipul nu adaugă nimic de la el. Dacă trimiți `"Stanci:"` fără spațiul de la sfârșit, iese
`Stanci:3`. Fiecare spațiu și fiecare virgulă dintre două bucăți trebuie să fie într-unul
dintre texte. Scoate spațiul din exemplu și rulează din nou.

Unde pui semnul de după un număr? În bucata următoare. Ca să iasă `45%`, trimite întâi
numărul, apoi un text care începe cu `%`:

```cpp
Serial.print(incarcare);
Serial.print("% ramas");
```

---

## Misiune: Primul raport al lui Dusty

Mai întâi, drumul de probă: **o secundă** înainte, **o secundă** înapoi, apoi stop. Sunt stânci
și în fața lui Dusty, și în spatele lui, așa că fiecare parte trebuie să dureze o secundă, nu
mai mult. Funcțiile pentru roți din primele lecții sunt la sfârșitul programului tău.

Apoi raportul. Ines a măsurat valorile astea pentru tine. Pune-le în variabile:

- `baterie` este 87
- `temperatura` este -12
- `numarRoti` este 6

Nu o numi pe ultima `roti`: numele acesta e luat de funcția pentru roți de la sfârșitul
programului tău, iar un program în care două lucruri au același nume nu se compilează.

Apoi trimite-le, o singură dată, în forma asta:

```text
Baterie: 87%, temperatura: -12 C, roti: 6
```

**Rezultat așteptat**

Dusty merge înainte, se întoarce de unde a plecat și se oprește. Apoi în monitorul serial vine
un singur rând, exact ca cel de mai sus.

```found-in
Multe aparate spun cum le merge printr-un rând scurt de cuvinte și numere.
- scale: Cântarul dintr-un magazin trimite la casă greutatea și „kg” ca un rând de text.
- thermometer: O stație meteo își trimite numerele în rânduri exact ca acesta.
- plane: Avioanele trimit la sol înălțimea și viteza în rapoarte scurte.
```
