```message
Omar: Acum vreau să spun și cât de departe. „DRIVE 120” și Dusty merge 120 de centimetri. Fără să mai număr eu pe degete.
```

Știi să primești rândul întreg. Dar pentru cip, `DRIVE 120` („mergi 120”) e doar un șir de
nouă semne. 120 din el nu e un număr. E un `1`, un `2` și un `0`, trei desene mici. Ai de
făcut două lucruri: să afli ce ordin e și să transformi desenele într-un număr.

### Compararea cuvintelor

Două texte nu pot fi comparate cu `==`. Asta ar întreba dacă ambele stau în același loc din
memorie, iar ele nu stau niciodată. Există funcții pentru asta:

- `strcmp(a, b)` e **0** când cele două texte sunt la fel
- `strncmp(a, b, 6)` se uită doar la primele 6 litere

Acel 0 surprinde pe toată lumea. Funcțiile acestea îți spun cât de mare e diferența. Nicio
diferență, 0.

Pentru `DRIVE 120` ai nevoie de a doua. Doar începutul e fix, `DRIVE` și un spațiu, șase
litere. Ce vine după e diferit de fiecare dată.

### De la desene la număr

`atoi` ia un text și îți dă numărul din el. Numele înseamnă „ASCII to integer” (din ASCII în
întreg). Dar trebuie să înceapă din locul potrivit. Textul `linie` începe cu un D, iar acela
nu e un număr. Cifrele încep de la cutia 6:

```cpp run
char ordin[] = "WAIT 350";

void setup() {
  Serial.begin(9600);
  if (strncmp(ordin, "WAIT ", 5) == 0) {
    int numar = atoi(ordin + 5);
    Serial.println(numar);
    Serial.println(numar + 1);
  }
}

void loop() {
}
```

`ordin + 5` înseamnă „același text, dar începe cu cinci litere mai târziu”. Al doilea rând
arată 351, deci acum e un număr adevărat, cu care poți calcula.

### Fă-o, apoi spune

La bază e bine să se știe când a terminat Dusty. Așa că, după fiecare drum, pune-l să spună
`Done` („gata”). Dacă Omar trimite ordinul următor cât timp Dusty încă merge, ordinul
așteaptă în cutie. Acolo încap 64 de litere.

---

## Misiune: Cât de departe spui tu

Când vine un rând `DRIVE` cu un număr, mergi înainte atâția centimetri. Folosește roțile: un
puls înseamnă 4,08 centimetri. Când Dusty stă pe loc, trimite `Done`.

Partea care adună rândul e deja în programul tău.

**Rezultat așteptat**

`DRIVE 120` îl duce pe Dusty 1,2 metri în față. Două ordine, unul după altul, sunt
îndeplinite unul după altul.

```found-in
Un cuvânt și un număr: multe mașini sunt conduse cu astfel de rânduri.
- printer: O imprimantă 3D primește un fișier cu mii de rânduri ca „G1 X120”.
- factory: Mașinile care taie metal își citesc drumul din rânduri ca acestea.
- drone: O dronă pentru școli zboară când îi trimiți „up 50” prin Wi-Fi.
```
